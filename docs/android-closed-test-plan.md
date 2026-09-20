# Android 封闭测试计划

> 更新日期：2026-09-07。
> 目标：将当前 PWA 打包为 Android App，先做免费封闭测试，不在留存验证前接入付费。

## 当前状态

- 已接入 Capacitor 8.4.3，并生成 `android/` 工程。
- App ID：`com.onesentence.english`。
- App 名称：`Saybit`。
- Web 资产目录：`app/`。
- 当前未接入 Google Play Billing、账号、云同步或统计后台。
- v52 工作区已在 `AndroidManifest.xml` 声明 `android.permission.RECORD_AUDIO`；仍需在 Android 真机验证 WebView 运行时授权、普通跟读录音和个人音色参考录音。

## 构建前置条件

- Android Studio。
- Android SDK。
- JDK，优先使用 Android Studio 自带 JBR。
- Google Play Console 开发者账号仅在上传封闭测试时需要。

## 本地流程

```bash
node scripts/check-regressions.cjs
npm.cmd run check
npm.cmd run build
npm.cmd run android:sync
npm.cmd run android:open
```

打开 Android Studio 后：

1. 完成 Gradle Sync。
2. 验证麦克风运行时授权流程。
3. 使用真机测试系统 TTS、录音、回放、本地存储、离线缓存和返回导航。
4. 生成 Debug 包进行内部验证。
5. 准备 Google Play 封闭测试时生成 signed AAB。

## 封闭测试检查项

- 首次安装和启动无白屏。
- 7 天课程、自然日期开放及循环复习正常。
- 五步开口训练、随机抽题和完成记录正常。
- 系统 TTS、慢速播放和双角色音色降级逻辑正常。
- 麦克风授权、录音、停止、回放和切页停止录音正常。
- 历史补学、收藏迁移和清除应用数据后的行为符合预期。
- 弱网、断网、升级 Service Worker 和 WebView 返回键行为正常。

第一轮主要观察首次成功开口率、次日回访、7 日完成、独立表达、收藏与主动复习，不测试付费转化。

## 上架前材料

- 应用名称、商店描述、图标和截图。
- 可公开访问的隐私政策。
- 数据安全表单和内容分级问卷。
- 测试用户邮箱列表或 Google Group。
- 已签名的 AAB。

数字权益收费必须遵守 Google Play Billing 和目标地区法规；只有免费内测证明留存及付费意愿后再开发。

## 历史方案一句话

早期计划围绕“每日一句和壁纸”制定，现已更新为当前场景口语、录音、个人表达和复习闭环测试。
