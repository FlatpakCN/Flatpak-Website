/**
 * Logto 认证服务（OIDC / PKCE）
 * - 配置来源：VITE_LOGTO_ENDPOINT / VITE_LOGTO_APP_ID / VITE_LOGTO_API_RESOURCE（见 .env.example）
 * - 未配置时登录入口自动隐藏，不影响站点其他功能
 *
 * Logto 控制台需注册的重定向地址：
 *   https://<站点域名>/auth/callback         （Sign-in redirect URIs）
 *   https://<站点域名>/                      （Post sign-out redirect URIs）
 */
import LogtoClient from '@logto/browser';
import { ref } from 'vue';

// 生产配置直接写死为默认值（均为公开信息，SPA 应用 ID 本就随前端源码可见）；
// 环境变量仍可覆盖，便于换租户或本地联调
const endpoint = import.meta.env.VITE_LOGTO_ENDPOINT || 'https://auth.jumbotron.cn';
const appId = import.meta.env.VITE_LOGTO_APP_ID || 'c2r6gi7qwog87l2gfw226';
const resource = import.meta.env.VITE_LOGTO_API_RESOURCE || 'https://api.flatpak.cn';

/** 后端 API 地址（跨站会话中枢：api.flatpak.cn 以父域 Cookie 共享登录态） */
export const API_BASE = import.meta.env.VITE_API_BASE || 'https://api.flatpak.cn';

/** 是否已在构建时配置 Logto */
export const logtoConfigured = Boolean(endpoint && appId);

/** 登录回调路由 */
export const LOGTO_CALLBACK_PATH = '/auth/callback';

/** Logto Account API 资源标识（后端用它实时拉取 Jumbotron 账号的姓名/头像） */
const ACCOUNT_API_RESOURCE = 'https://default.logto.io/account';

let client = null;

/** 获取 Logto 客户端单例（仅登录回调页直接使用） */
export function getClient() {
  if (!logtoConfigured) throw new Error('Logto 未配置（缺少 VITE_LOGTO_ENDPOINT / VITE_LOGTO_APP_ID）');
  if (!client) {
    client = new LogtoClient({
      endpoint,
      appId,
      // 'all' 为旧版 Logto Account API 的资料读写作用域（新版会忽略未知作用域）
      scopes: ['openid', 'profile', 'email', 'offline_access', 'all'],
      resources: resource ? [resource] : undefined,
    });
  }
  return client;
}

/** 全局登录状态（响应式，供组件直接引用） */
export const authState = ref({ ready: false, authenticated: false, user: null });

/** 把 idToken 交给后端换取共享会话 Cookie（登录成功后调用，供其他站点检测登录态） */
async function syncBackendSession() {
  try {
    const client = getClient();
    const idToken = await client.getIdToken();
    if (!idToken) return;
    // 附带 Account API 访问令牌（可选）：后端用它实时拉取 Jumbotron 账号的姓名/头像；
    // 获取失败不影响会话建立，后端会回退用 idToken claims 同步
    let accountToken = null;
    try {
      accountToken = (await client.getAccessToken(ACCOUNT_API_RESOURCE)) || null;
    } catch {
      // 旧版 Logto 或未启用 Account API 时忽略
    }
    await fetch(`${API_BASE}/api/v2/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ idToken, accountToken }),
    });
  } catch {
    // 同步失败不影响本站登录态
  }
}

/**
 * 查询后端共享会话（返回 {authenticated, user} 或 null）
 * 请求失败时抛错（与「确认未登录」区分，供 refreshAuth 静默刷新时保持原状态）
 */
async function fetchBackendSession() {
  const res = await fetch(`${API_BASE}/api/v2/auth/session`, {
    method: 'GET',
    credentials: 'include',
  });
  if (!res.ok) throw new Error(`会话查询失败（${res.status}）`);
  const json = await res.json();
  return json?.data || null;
}

/** 清除后端共享会话（退出登录时调用，避免其他站点仍保持登录态） */
async function clearBackendSession() {
  try {
    await fetch(`${API_BASE}/api/v2/auth/session`, {
      method: 'DELETE',
      credentials: 'include',
    });
  } catch {
    // 忽略网络错误
  }
}

/**
 * 确保后端共享会话可用（供评论等需要 Cookie 鉴权的操作在提交前调用）
 * 已有会话直接返回 true；否则尝试用本站 Logto 会话换取后端会话后再判断
 */
export async function ensureBackendSession() {
  try {
    const res = await fetch(`${API_BASE}/api/v2/auth/session`, {
      method: 'GET',
      credentials: 'include',
    });
    const json = await res.json();
    if (json?.data?.authenticated) return true;
  } catch {
    return false;
  }
  if (!logtoConfigured) return false;
  try {
    const client = getClient();
    const idToken = await client.getIdToken();
    if (!idToken) return false;
    let accountToken = null;
    try {
      accountToken = (await client.getAccessToken(ACCOUNT_API_RESOURCE)) || null;
    } catch {
      // 同 syncBackendSession：Account API 令牌可选
    }
    const res = await fetch(`${API_BASE}/api/v2/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ idToken, accountToken }),
    });
    const json = await res.json();
    return Boolean(json?.data?.authenticated);
  } catch {
    return false;
  }
}

/**
 * 刷新登录状态与用户信息（应用启动时自动调用一次）
 * @param {boolean} [silent] 静默模式（路由切换时使用）：请求失败保持原状态，不闪断登录态
 */
export async function refreshAuth(silent = false) {
  if (!logtoConfigured) return;
  try {
    // 以后端共享会话（父域 Cookie）为登录态唯一事实源：
    // 任一站点登录（写入 Cookie）后其他站点刷新即同步登录；
    // 任一站点退出（清除 Cookie）后其他站点刷新即同步退出。
    const session = await fetchBackendSession();

    if (session?.authenticated && session.user) {
      // 本站若有 Logto 会话则用 claims 补充昵称/头像，并顺带续期后端会话
      let user = {
        sub: null,
        username: session.user.username,
        name: session.user.displayName || null,
        email: session.user.email || null,
        picture: session.user.avatar || null,
        // avatar 为 picture 的别名（组件统一读 user.avatar）
        avatar: session.user.avatar || null,
      };
      try {
        if (await getClient().isAuthenticated()) {
          const claims = await getClient().getIdTokenClaims();
          user = {
            sub: claims.sub,
            username: claims.username || claims.name || claims.sub.slice(0, 8),
            // 昵称/头像以后端会话（登录时从 Jumbotron 账号资料同步）为准，Logto claims 仅作回退
            name: session.user.displayName || claims.name || null,
            email: claims.email || null,
            picture: session.user.avatar || claims.picture || null,
            avatar: session.user.avatar || claims.picture || null,
          };
          syncBackendSession();
        }
      } catch {
        // 用会话返回的用户信息即可
      }
      authState.value = { ready: true, authenticated: true, user };
      return;
    }

    // 后端无会话：一律视为未登录（其他站点的退出登录会同步到这里）
    authState.value = { ready: true, authenticated: false, user: null };
  } catch {
    // 静默刷新（路由切换）失败时保持现状，避免网络抖动把已登录用户闪成未登录
    if (!silent) authState.value = { ready: false, authenticated: false, user: null };
  }
}

/** 登录来源页的 sessionStorage 键（回调页建立后端会话后跳回此页面） */
const POST_REDIRECT_KEY = 'auth_post_redirect';

/** 跳转 Logto 登录（登录完成后回到当前页） */
export async function signIn() {
  // 不把 postRedirectUri 交给 SDK：SDK 会在回调处理内立即自动跳转，
  // 导致回调页还没建立后端共享会话就被卸载（POST session 被 abort）。
  // 改为自行记录来源页，回调页完成 ensureBackendSession 后手动跳回。
  sessionStorage.setItem(POST_REDIRECT_KEY, window.location.href);
  await getClient().signIn({
    redirectUri: window.location.origin + LOGTO_CALLBACK_PATH,
  });
}

/** 读取并清除登录来源页（仅限同源地址，防开放重定向） */
export function consumePostRedirect() {
  let target = null;
  try {
    target = sessionStorage.getItem(POST_REDIRECT_KEY);
    sessionStorage.removeItem(POST_REDIRECT_KEY);
  } catch {
    return null;
  }
  if (!target) return null;
  try {
    const url = new URL(target, window.location.origin);
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
}

/** 退出登录（回到站点首页，同时清除后端共享会话） */
export async function signOut() {
  await clearBackendSession();
  try {
    await getClient().signOut(window.location.origin);
  } finally {
    authState.value = { ready: true, authenticated: false, user: null };
  }
}

/**
 * 获取面向后端 API 的 access token（未登录 / 未配置资源时返回 null）
 * 用于给后端接口附加 Authorization: Bearer 头
 */
export async function getAccessToken() {
  if (!logtoConfigured || !resource) return null;
  try {
    return await getClient().getAccessToken(resource);
  } catch {
    return null;
  }
}

/** 获取 Account API 访问令牌（站内修改姓名/头像时随请求交给后端转发 Jumbotron） */
export async function getAccountToken() {
  try {
    return (await getClient().getAccessToken(ACCOUNT_API_RESOURCE)) || null;
  } catch {
    return null;
  }
}

/**
 * 站内修改姓名/头像（后端转发 Jumbotron Account API，再更新本地资料）
 * @param {{displayName?: string, avatar?: string}} fields
 * @returns {Promise<{displayName: ?string, avatar: ?string}>}
 */
export async function updateAccountProfile(fields) {
  const accountToken = await getAccountToken();
  if (!accountToken) {
    throw new Error('无法获取账户令牌，请退出后重新登录再试');
  }
  const res = await fetch(`${API_BASE}/api/v2/auth/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ ...fields, accountToken }),
  });
  const json = await res.json();
  if (!res.ok || json?.code !== 0) {
    throw new Error(json?.message || '保存失败，请稍后再试');
  }
  return json.data;
}

/**
 * 上传头像文件（dataURL），后端转存 COS 并返回地址
 * @param {string} imageData - data:image/png;base64,... 形式的图片数据
 */
export async function uploadAvatarData(imageData) {
  const res = await fetch(`${API_BASE}/api/v2/auth/avatar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ imageData }),
  });
  const json = await res.json();
  if (!res.ok || json?.code !== 0) {
    throw new Error(json?.message || '头像上传失败');
  }
  return json.data.url;
}

// 应用启动时初始化登录状态
refreshAuth();
