# 墨阅 · Android

墨阅的 Android 版：本地书架、在线书城与轻小说文库、EPUB / TXT / PDF / MOBI / AZW3 阅读、目录、书签、划线与笔记、阅读统计。

手机端交互：超大 EPUB 自动按卷拆分，分卷合并为一本书；书架支持列表 / 网格两种模式，右上角一键切换；默认沉浸阅读，轻点正文中间切换工具栏，左右滑动或点击屏幕两侧翻页。暂不包含本地音乐、离线听书和自动更新；设置里可以手动检查更新。

## 网站

手机版官网：https://langlijun666.github.io/moyue-android/

电脑版官网：https://langlijun666.github.io/moyue-reader/

## 下载

- [GitHub Releases](https://github.com/Langlijun666/moyue-android/releases/latest)
- [OSS 镜像（ZIP）](https://moyue-release-files.oss-cn-hangzhou.aliyuncs.com/updates/android/Moyue.Android_0.34.8_arm64.apk.zip)

当前 **v0.34.8 · arm64 · Android 7.0+**。这是 debug 签名测试包，安装时需允许「安装未知应用」。签名与 0.34.7 一致。

### 0.34.8 更新

- 「跨书源搜索」同时查找线上书城、公版书和轻小说文库，某个来源失败时可单独重试。
- 书目可加入「想读」。入库后，书城会显示书架状态，可直接打开已入库的书或卷。
- 从书架或书城底栏打开「下载任务」，可查看、取消或重试任务。轻小说下载后，可单独重试未入库的卷。
- 旧书缺少书源记录时，重新下载并匹配到同一份文件后会关联原记录，保留进度和笔记。

完整版本记录见 [CHANGELOG.md](CHANGELOG.md)。

> 阿里云 OSS 默认域名不允许直接公开分发 `.apk`，所以 OSS 渠道提供的是 APK 压缩包；GitHub 渠道可以直接下载 APK。

![Android 阅读](docs/android-reader.png)

![Android 设置](docs/android-settings.png)

## 构建

1. 安装 JDK 17、Android SDK（platform 37 / build-tools 37）、NDK 27。
2. 添加 Rust Android target：
   `rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android`
3. `npm install`
4. `npx tauri android init --ci`
5. 设置 `JAVA_HOME`、`ANDROID_HOME`、`NDK_HOME`、`GRADLE_USER_HOME`，建议放在非系统盘。
6. `npm run android:build`

Windows 非管理员无法创建符号链接时，构建脚本会自动回退到 Gradle 直接打包；工程路径含中文时，脚本会补上 `android.overridePathCheck=true`。

## 说明

- 桌面版：[moyue-reader](https://github.com/Langlijun666/moyue-reader)
- 本仓库包含完整 Tauri 源码；桌面端的发布流程仍以桌面仓库为准。
- 阅读进度、书签、笔记都保存在本机 WebView 中，清除应用数据会一并清除。
- MIT License。
