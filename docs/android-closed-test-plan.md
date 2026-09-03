# Android 封闭测试计划

> 更新日期：2026-09-03  
> 目标：把当前 PWA 原型打包为 Android App，先做免费封闭测试，验证每日打开率、完成率、次日回访和壁纸导出率。

## 1. 当前状态

- 已加入 Capacitor。
- 已生成 Android 工程：`android/`。
- App ID：`com.onesentence.english`。
- App 名称：`一句英语`。
- Web 资产目录：`app/`。
- 当前暂未接入 Google Play Billing。

## 2. 本机缺失工具链

当前机器尚未检测到：

- Java / JDK。
- Android SDK。
- Gradle 全局命令。
- `ANDROID_HOME` 环境变量。

下一步需要安装 Android Studio。安装后通过 Android Studio 自带的 JDK、SDK 和 Gradle Wrapper 进行构建。

## 3. 开发命令

```bash
npm run check
npm run android:sync
npm run android:open
```

Android Studio 打开后：

1. 等待 Gradle Sync 完成。
2. 连接 Android 设备或启动模拟器。
3. 点击 Run 验证 Debug 包。
4. 准备封闭测试时生成 signed AAB。

## 4. 封闭测试前必须准备

- Google Play Console 开发者账号。
- App 名称、短描述、完整描述。
- 应用图标和截图。
- 隐私政策 URL。
- 数据安全表单。
- 内容分级问卷。
- 测试用户邮箱列表或 Google Group。
- 内测版本 AAB。

## 5. 第一轮测试指标

第一轮不收费，只验证产品是否值得继续。

- 首次完成率：打开后完成“听一句 + 说一遍 + 完成”的比例。
- 次日回访率：第二天是否回来。
- 7 日完成天数：7 天内至少完成 3 天的人数比例。
- 壁纸导出率：完成练习后是否导出壁纸。
- 主观反馈：用户是否觉得“一天一句”刚好，是否愿意为壁纸/小组件付费。

## 6. 已知技术风险

- Android WebView 对 Web Speech API 的支持可能不稳定。
- “说一遍”在部分机型上可能只能作为手动完成动作。
- 自动更换系统壁纸需要原生权限，当前版本仅支持导出壁纸。
- 桌面小组件尚未实现，属于付费点验证后的第二阶段能力。

## 7. 下一阶段开发

如果第一轮内测数据可接受，再开发：

- 原生 TTS 或云端高质量 TTS。
- Android 桌面小组件。
- 壁纸保存到相册。
- 基础事件统计。
- Google Play Billing 付费验证。
