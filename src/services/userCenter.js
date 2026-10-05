/**
 * 账号中心数据服务（我的收藏 / 我的评论）
 * 鉴权复用跨站会话 Cookie；接口约定 code === 0 成功。
 */
import { API_BASE } from './logto.js';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, { credentials: 'include', ...options });
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.code !== 0) {
    throw new Error(json?.message || '请求失败，请稍后再试');
  }
  return json.data;
}

/** 我的收藏应用列表（后端已过滤删除/隐藏目标） */
export function fetchFavoriteApps() {
  return request('/api/v2/user/favorites?type=app');
}

/** 我收藏的应用集列表 */
export function fetchFavoriteCollections() {
  return request('/api/v2/user/favorites?type=collection');
}

/** 取消收藏（type: app | collection） */
export function removeFavorite(type, id) {
  return request(
    `/api/v2/user/favorites/${encodeURIComponent(type)}/${encodeURIComponent(id)}`,
    { method: 'DELETE' }
  );
}

/** 我的评论（分页，含目标名称与状态） */
export function fetchMyComments(page = 1, pageSize = 10) {
  return request(`/api/v2/user/comments?page=${page}&pageSize=${pageSize}`);
}
