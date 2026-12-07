import { ref } from 'vue';

// 维护窗口最后一天（北京时间，yyyy-mm-dd）：横幅的恢复期限（次日之前）与自动下线时间都由它生成，延期只改这一处
const RECOVER_DATE = '2026-12-07';
// 恢复期限文案 = 维护窗口最后一天的次日（2026-12-07 → 「12 月 8 日」）；以 UTC 正午锚点做日期加法，跨月/跨年不会出错
const [recoverY, recoverM, recoverD] = RECOVER_DATE.split('-').map(Number);
const nextDay = new Date(Date.UTC(recoverY, recoverM - 1, recoverD, 12) + 24 * 60 * 60 * 1000);
const deadlineLabel = `${nextDay.getUTCMonth() + 1} 月 ${nextDay.getUTCDate()} 日`;

/**
 * 站点公告（后端维护等需要全站常驻提示的场景），由 SiteNotice.vue 渲染。
 * 公告写在前端而不走接口：后端维护期间接口本身可能不可用。
 * 上线 / 下线 / 改文案都只改这个文件。
 */
export const siteNotice = {
  // 公告开关：提前恢复时改为 false
  enabled: true,
  // 自动下线时间：维护窗口最后一天结束后隐藏（即期限日零点），长开的标签页无需刷新
  endAt: `${RECOVER_DATE}T23:59:59+08:00`,
  // 接口失败提示开关：本次维护只涉及用户管理系统，公共 API 不受影响，搜索面板与接口错误不显示维护提示
  apiHint: false,
  // 顶部横幅文案
  text: `用户管理系统在更新维护，预计 ${deadlineLabel}前恢复。`,
  // 全局搜索面板内的短提示（浮层会盖住横幅；仅 apiHint 为 true 时显示）
  searchText: `站点后端服务升级维护中，预计 ${deadlineLabel}恢复`,
};

const endMs = Date.parse(siteNotice.endAt);
// 下线时间写错时按「未到期」处理：宁可多显示，也不能让公告静默消失
const expired = !Number.isNaN(endMs) && endMs <= Date.now();

/** 公告是否生效（到点后自动变为 false） */
export const siteNoticeActive = ref(siteNotice.enabled && !expired);

// 到点自动下线：延时超过 setTimeout 上限（约 24.8 天）会立即触发，这种情况留给下次启动时判断
const remaining = endMs - Date.now();
if (siteNoticeActive.value && remaining > 0 && remaining < 0x7fffffff) {
  setTimeout(() => {
    siteNoticeActive.value = false;
  }, remaining);
}
