/*
 * 风栖四时 · 静态发布页链接配置
 * ------------------------------------------------------------------
 * 上线前，只需要改下面这几个值（把 YOUR_* 换掉）：
 *   githubOwner   GitHub 用户名 / 组织名
 *   githubRepo    公开仓库名（建议 fengqi-sishi）
 *   itchUser      itch.io 用户名
 *   itchSlug      itch.io 项目 slug（建议 fengqi-sishi）
 *   releaseTag    Release 标签（v2.4 必须与 GitHub Release 的 tag 完全一致）
 *   contactEmail  可选：真实反馈邮箱；暂不公开可保留 YOUR_EMAIL
 *   siteUrl       可选：GitHub Pages 地址，用于 canonical 与分享图绝对地址
 *
 * 说明：
 * - 直接下载文件统一以 releaseTag 拼成 GitHub Release 资产直链。
 * - 账号仍是占位时：本地 file:// / localhost 预览会走站内 downloads/ 或原始发布目录；
 *   线上会给出“发布前请在 site-config.js 填账号”的轻提示。
 * - itch 链接格式为 https://<itchUser>.itch.io/<itchSlug>。
 * - 改完保存即可，不必改 HTML。浏览器刷新时若看到旧值，请强制刷新。
 */
window.FENGQI_SITE_CONFIG = {
  githubOwner: "Jiangzhao233",
  githubRepo: "fengqi-sishi",
  itchUser: "",
  itchSlug: "",
  releaseTag: "v2.4",
  contactEmail: "",
  siteUrl: "https://jiangzhao233.github.io/fengqi-sishi/",
};
