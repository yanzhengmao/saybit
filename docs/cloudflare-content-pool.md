# 已归档：Cloudflare 内容池方案

早期 D1 表达内容池、外部壁纸和 `/api/today` 方案已停用；课程内容仍以 `app/sentences.json` 和 `app/course-alignment.js` 静态打包。当前仅启用独立的 `/api/translate-answer`，通过 Cloudflare Workers AI 的 Qwen 模型生成个人回答；旧 D1 API 与迁移文件仍是历史实验代码。
