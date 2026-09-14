# 已归档：Cloudflare 内容池方案

早期 D1 表达内容池、外部壁纸、`/api/today` 和 `/api/image` 方案已停用，对应函数已从 v49 工作区删除，部署后线上路由同步移除；课程内容仍以 `app/sentences.json` 和 `app/course-alignment.js` 静态打包。当前仅启用 `/api/translate-answer`，先通过 Cloudflare Workers AI 的 M2M100 生成直译，再由 SEA-LION 结合场景润色；D1 迁移文件仅作为历史实验记录保留。
