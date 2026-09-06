# Saybit 开发记录

## 2026-09-05：启动白屏修复

### 问题

- 页面长期停留在“正在打开今日句子”。
- 静态资源和 `sentences.json` 可以请求成功，但渲染链没有完成。
- 旧版 Service Worker 会优先返回旧缓存，导致手机端持续使用旧页面。

### 修复

- 重写 `app/main.js` 启动与渲染流程，保留 `#today` / `#history`、TTS、MediaRecorder、本地收藏、历史记录和 Canvas 壁纸导出能力。
- 增加句库加载失败处理，避免无提示地停留在初始占位页。
- 移除会覆盖页面文案、且已发生编码损坏的旧补丁入口。
- 修复壁纸模板脚本中的编码问题。
- Service Worker 更新为 `saybit-static-v28`，联网优先、离线回退缓存。
- 增加旧版 Safari 兼容的文本转义实现。

### 验证与部署

- `node --check app/main.js` 通过。
- `node --check app/service-worker.js` 通过。
- 30 条本地句库 JSON 校验通过。
- `npm run build` 通过。
- 已用真实浏览器验证本地页面和正式域名页面可渲染今日句子。
- 正式地址：<https://one-sentence-english.pages.dev/>
- 缓存穿透验证地址：<https://one-sentence-english.pages.dev/index.html?verify=28#today>

### Git

- `2c03a6e fix: repair Saybit startup rendering and offline cache`
- `9c86c0a chore: ignore local browser diagnostics`

## 2026-09-06：从单句轮换升级为场景时间线

### 产品规则

- 每天保持 1 句核心句，附带 2 条简短常用表达。
- 一个场景连续学习 7 天，按自然日期自动推进，完成按钮不阻塞进度。
- 免费用户可以永久复习已经按日期解锁的场景内容。
- 历史页面仍只展示最近 7 天完成记录；场景复习与完成记录分开。
- Pro 仅提供“提前学习当前场景未来内容”的 UI 占位，不接会员和支付。

### 第一批场景

1. 职场会议：推进一个项目。
2. 旅行住宿：完成酒店入住。
3. 日常聊天：约朋友周末见面。

每个场景包含 7 天内容，共 21 天。每一天包含核心句、中文释义、两条简短表达、重点短语、三个单词、正式变体、口语变体和替换提示。

### 实现说明

- 首次打开新版时，将当天日期保存为个人学习起点，之后按自然日期推进。
- 今日页增加场景名称、场景天数、简短表达、单词和场景时间线。
- 时间线中已解锁内容可以进入复习；未解锁内容只显示 Pro 占位。
- 历史页增加“已解锁场景”，用于永久复习，不改变最近 7 天完成记录规则。
- Canvas 壁纸与首页共用同一学习日期算法，确保每日句子一致。

## 2026-09-06：场景输出训练样板

“职场会议：推进一个项目”7 天已加入主动输出训练：

- 首屏先显示中文场景问题，不直接展示核心英文。
- 用户可以先进行一次本地录音尝试，也可以无压力地直接查看参考表达。
- 揭晓后提供核心句播放、慢速播放、跟读录音和本地回放。
- 每天加入一段 4 轮微对话；第 7 天使用 6 轮总结对话。
- 对话支持整段 TTS、单句 TTS，以及用户角色台词的逐句录音。
- 最后再次隐藏英文，引导用户根据中文场景主动召回核心句。
- 全流程不使用语音识别、AI 评分或 AI 对话，音频不上传。

当前仅将职场场景作为体验样板。旅行住宿和日常聊天将在确认交互节奏后，再按同一结构补齐。

### v31 部署记录

- 生产部署时间：2026-09-06。
- 正式地址：<https://one-sentence-english.pages.dev/>
- 缓存穿透验证地址：<https://one-sentence-english.pages.dev/index.html?verify=31#today>
- Pro UI 预览：<https://one-sentence-english.pages.dev/index.html?pro=preview&v=31#today>
- Cloudflare Pages 部署版本：<https://a9f5cd0d.one-sentence-english.pages.dev>
- 已验证生产环境返回 `main.js?v=31`、场景挑战交互和包含 `promptCn` / `dialogue` 的本地句库。
