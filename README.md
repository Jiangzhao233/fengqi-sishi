<!-- 风栖四时 v2.4：公开发布说明 + 下载页。应用源码不公开。 -->

<h1 align="center">风栖四时</h1>

<p align="center"><strong>FENGQI SISHI · 把四时，种在一屏里。</strong></p>
<p align="center">v2.4「四时有果」正式版 · 2026-12-29 · 免费 · 无需登录 · 可离线</p>

<p align="center">
  <img src="docs/assets/images/v24-actions.jpg" alt="风栖四时 v2.4 宽屏画面：苹果树、睡在树杈上的奶牛猫、树下读书的两个人与小动物，主时钟周围亮着四季计时环" width="860">
</p>

一屏会呼吸的四季草地：樱花、雨帐、树下的猫狗和一本摊开的书，陪你读书、看天气、听雨；现在，春露、夏蒲公英、秋橡果和冬雪球会沿着时钟亮起——四时有果。

> 这个仓库只公开发布说明与下载页；**应用源码不公开**。安装包在 [Releases](../../releases/tag/v2.4)。

## 下载 v2.4

**发布渠道：** [GitHub Releases v2.4](../../releases/tag/v2.4) — 所有平台包、说明与校验清单都在这里。  
**在线下载页：** [https://jiangzhao233.github.io/fengqi-sishi/](https://jiangzhao233.github.io/fengqi-sishi/)（发布页里也提供各平台直链与网页版在线试玩）。

| 平台 | 文件（Release 附件） | 大小 | 说明 |
| --- | --- | --- | --- |
| Android 8.0+ | [fengqi-sishi-v2.4-android.apk](../../releases/download/v2.4/fengqi-sishi-v2.4-android.apk) | 1.9 MB | versionCode 24 / versionName 2.4；与 v2.3 相同签名证书；需允许安装未知应用；**未真机实测** |
| Windows 10/11 x64 | [fengqi-sishi-v2.4-windows-x64.exe](../../releases/download/v2.4/fengqi-sishi-v2.4-windows-x64.exe) | 4.2 MB | 单文件，需 WebView2 Runtime；未代码签名，可能遇 SmartScreen；旧版先从托盘退出 |
| 网页 / 任意系统 | [fengqi-sishi-v2.4-web.html](../../releases/download/v2.4/fengqi-sishi-v2.4-web.html) | 3.1 MB | 单文件离线版；支持 WebGL 2 的现代浏览器；天气同步才联网 |
| macOS Apple 芯片 | [fengqi-sishi-v2.4-macos-apple-silicon.zip](../../releases/download/v2.4/fengqi-sishi-v2.4-macos-apple-silicon.zip) | 100.7 MB | 未签名、未公证；未在 Mac 实机运行；原生桌面层改由 Finder 操作图标 |
| macOS Intel | [fengqi-sishi-v2.4-macos-intel.zip](../../releases/download/v2.4/fengqi-sishi-v2.4-macos-intel.zip) | 105.3 MB | 同上；按芯片选择 |
| iPhone · Xcode 工程 | [fengqi-sishi-v2.4-iphone-xcode.zip](../../releases/download/v2.4/fengqi-sishi-v2.4-iphone-xcode.zip) | 12.0 MB | 供 Mac 上 Xcode 编译并自备团队签名；**没有签名 IPA**；未真机运行 |
| iPhone · 主屏幕 PWA | [fengqi-sishi-v2.4-iphone-pwa.zip](../../releases/download/v2.4/fengqi-sishi-v2.4-iphone-pwa.zip) | 1.9 MB | 解压得到 `iphone-pwa/` 四个文件；放到同一个 HTTPS 目录，Safari 添加到主屏幕 |
| iPhone · 四季锁屏 | [fengqi-sishi-v2.4-iphone-lockscreens.zip](../../releases/download/v2.4/fengqi-sishi-v2.4-iphone-lockscreens.zip) | 3.8 MB | spring / summer / autumn / winter 四张静态 JPG，不是实况照片 |
| 说明与校验 | [先读我](../../releases/download/v2.4/fengqi-sishi-v2.4-readme-zh.txt) · [更新说明](../../releases/download/v2.4/fengqi-sishi-v2.4-release-notes.txt) · [SHA256SUMS](../../releases/download/v2.4/fengqi-sishi-v2.4-SHA256SUMS.txt) | — | 建议下载前先读「先读我」 |

Windows 包另附 [LICENSE.txt](../../releases/download/v2.4/fengqi-sishi-v2.4-windows-LICENSE.txt) 与 [NOTICE.txt](../../releases/download/v2.4/fengqi-sishi-v2.4-windows-NOTICE.txt)（WebView2 的许可与声明）。

> 未上架 Google Play / App Store / Microsoft Store 等任何应用商店。所有包均为同版本构建与本地自检结果；请结合下方「测试状态」阅读，不要把未验证的项当作已实测。

## 看见它

<p align="center">
  <img src="docs/assets/images/spring.jpg" alt="春：樱花把草地叫醒" width="168">
  &nbsp;
  <img src="docs/assets/images/grove.jpg" alt="夏：风穿过一树浓荫" width="168">
  &nbsp;
  <img src="docs/assets/images/autumn.jpg" alt="秋：金色落满肩头" width="168">
  &nbsp;
  <img src="docs/assets/images/winter.jpg" alt="冬：雪把世界调成静音" width="168">
  &nbsp;
  <img src="docs/assets/images/rain.jpg" alt="雨：帐篷里刚好有光" width="168">
</p>
<p align="center"><sub>四季与雨帐画面：春 · 夏 · 秋 · 冬 · 雨（各平台下载与高清图见发布页 / GitHub Releases）</sub></p>

<p align="center">
  <img src="docs/assets/images/v24-harvest.jpg" alt="风栖四时 v2.4：番茄 +1 今天第 1 颗，收获小番茄弹起" width="168">
  &nbsp;&nbsp;
  <img src="docs/assets/images/v24-overcast.jpg" alt="风栖四时 v2.4：阴天树影与四季计时环" width="380">
  &nbsp;&nbsp;
  <img src="docs/assets/images/v24-overcast-compare.jpg" alt="风栖四时 v2.4 阴天光影对比：左旧右新" width="390">
</p>
<p align="center"><sub>v2.4：四季计时环与收获时刻 · 阴天光影（左旧 / 右新）</sub></p>

## 好玩的地方

- **四时与天气 / 时间盘** — 春樱、夏荫、秋金、冬雪；10 种天气 × 7 个时段。可手动选天气，也可以用 Open-Meteo 按位置或城市名同步当地天气。天气同步完全可选。
- **能摸的草地与小动物** — 滑过草地，草叶顺着让开；轻点树冠、书、苔石、花草，或猫猫、小狗和比熊，会得到不同反应。夏天轻点探出草丛的兔子，它会竖耳弹起再钻回草里；入夜后有萤火虫。点草地可进入纯景模式。
- **v2.4 四时有果 · 四季计时环** — 春露、夏蒲公英、秋橡果、冬雪球沿着时钟依次亮起；小番茄走过时新浮现的一颗会轻弹，已亮起的点会偶尔轻颤；可在设置里关闭「计时环」只看数字。
- **v2.4 果实成熟音** — 叶片轻响、果梗弹开、果子落进编篮，约 2.7 秒；最后一次轻落接住收获动画，提示音可单独关闭。
- **v2.4 树下新日常** — 白天的两人会转头说笑、绕树散步，休息时一起玩双色掌机；春天赏花，夏天被熟苹果轻碰头顶，冬天在雪地画雪天使。专注、恶劣天气、纯景与减少动态效果会限制外出动作。
- **v2.4 阴天光影** — 树冠内外遮挡、树皮亮边与草地漫射阴影重做，阴天不再扁平；原有风浪、弯曲与触摸计算保持不变。
- **v2.4 Mac 桌面** — 改用原生桌面窗口类型，不接收鼠标、不主动抢焦点，桌面图标交给 Finder；场景交互请回到主窗口（菜单栏或 Control + Option + D）。仍待 Mac 实机确认图标显示与拖拽。
- **会结果的番茄钟** — 藤蔓进度、番茄弹起与收获栏、每日目标、自动休息 / 自动专注、禅境模式，音乐 / 环境 / 人宠三路独立声音。随时调整时长仍在：专注与休息中都能改，已用时间、暂停状态与同类下一轮沿用新时长；专注 1–120 分钟，休息 1–30 分钟。
- **雨天雏菊帐篷** — 大雨、雷雨、暴雪时，两人躲进蜂蜜色雏菊帐篷，小动物挤在檐下，门前有发光的小篝火；细雨里撑油纸伞。

## 画面之外：十一个版本怎么长出来的

从 **v1.4 到 v2.4**，十一个版本，没有一步到位：旧时钟慢慢长成藤蔓环，黄雨披变成雏菊帐篷，番茄从「只会走」到会弹进收获栏，现在又沿着四季长出露珠、蒲公英、橡果和小雪球；人提想法、挑毛病，AI 写代码、搭场景、跑检查，也有 AI 审查员从画面和体验上挑刺。

| 版本 | 这一段的关键词 |
| --- | --- |
| v1.4 | 时间开始流淌 |
| v1.5 | 专注与禅境 |
| v1.6 | 天气与弧盘 |
| v1.7 | 半圆时间轮盘 |
| v1.8 | 时间盘的手感 |
| v1.9 | 每日目标与进度环 |
| v2.0 | 逐帧生长的环 |
| v2.1 | 藤蔓新时钟与雨幕 |
| v2.2 | 收获时刻 |
| v2.3 | 随时调整时长 |
| v2.4 | 四时有果 |

## 测试状态（不夸大）

| 范围 | 已验证 | 尚未验证 / 边界 |
| --- | --- | --- |
| Windows x64 | 主窗口、桌面、竖屏自检通过；计时环/收获音/自动衔接与时长同步检查通过 | 未代码签名；不同硬件与系统版本未逐一实测 |
| Android | APK 签名、对齐、内容校验通过；versionCode 24 / versionName 2.4；与 v2.3 使用同一签名证书 | **未在 Android 真机安装与运行** |
| macOS | Apple 芯片 / Intel 归档结构、可执行权限、符号链接、内置页面已校验（在 Windows 上组装）；窗口创建与返回逻辑已模拟检查 | **未在 Mac 实机运行；未签名、未公证；Finder 图标显示与拖拽仍需真机确认** |
| iPhone | Xcode 工程资源、主屏幕 PWA 离线重载与四季锁屏 JPG 已核对 | **未在 iPhone 真机运行；未提供签名 IPA** |
| 网页单文件 | 4 季 × 10 天气 × 7 时段共 280 组合、40 组纯景切换、离线重载与计时/声音测试通过；不依赖外网 CDN | 不同浏览器/显卡的 WebGL 2 表现可能不同 |
| 上架 | — | **未上架任何应用商店** |

详细更新见 `更新说明-v2.4.txt` 与发布包内 `SHA256SUMS.txt`；发布页对应区块为「安装与状态」。

## 安装提示

- **Android 8.0+**：需要支持 WebGL 2 的系统 WebView；安装时允许「安装未知应用」。与 v2.3 使用同一签名证书，可覆盖升级。
- **Windows 10 / 11 x64**：需要 Microsoft WebView2 Runtime（Win11 通常自带）。未签名，SmartScreen 可能提示「未知发布者」，可点「更多信息 → 仍要运行」；**升级前先从系统托盘退出旧版**。Ctrl + Alt + D 切换互动桌面。
- **macOS**：按芯片选择；未签名、未公证，Gatekeeper 可能阻止。可尝试在「系统设置 → 隐私与安全性」允许或右键「打开」；若仍不可以，请等后续签名版本。v2.4 起桌面为原生桌面层、不接收鼠标、不主动抢焦点，桌面图标交给 Finder；要拨草、点兔子或调节天气，请从菜单栏「打开主窗口」或 Control + Option + D 返回。
- **iPhone**：没有可直接安装的签名 IPA。Xcode 工程需 Mac 与自己的开发团队；PWA 需 HTTPS 静态主机并「添加到主屏幕」；锁屏是静态 JPG。PWA 首次加载成功后可离线，实时天气仍需联网，不提供原生实况照片导出。
- **网页版**：下载单文件 HTML，用支持 WebGL 2 的现代浏览器打开；别用会禁用脚本的聊天软件内置预览器。首次加载后即可离线使用。

## 隐私与许可

- **隐私**：不登录、不注册；专注记录、偏好与场景设置保存在本机 `localStorage`，无云同步。定位与 Open-Meteo 天气同步完全可选；只有你主动选位置或输入城市名时才会联网。完整说明见 [docs/privacy.html](docs/privacy.html)（部署后访问 `/privacy.html`）。
- **使用与分享许可**：「个人免费使用 · 允许原包分享 · 不商用 / 不二次售卖」。已由项目所有者确认，自 2026-12-29 起随 v2.4 正式发布生效；详见 [docs/LICENSE-风栖四时.md](docs/LICENSE-风栖四时.md)。
- **第三方**：Three.js（MIT）、Microsoft WebView2（LICENSE / NOTICE 随 Windows 包）、ZCOOL KuaiLe 与 LXGW WenKai TC（OFL 1.1）、Open-Meteo 天气数据（CC BY 4.0，非商业免费 API）。完整声明见 [docs/THIRD-PARTY-NOTICES.md](docs/THIRD-PARTY-NOTICES.md) 与 `docs/assets/licenses/`。

## 反馈

遇到安装问题、画面或体验上的不对劲，欢迎在 [GitHub Issues](../../issues) 开一条。请尽量附上设备型号、系统版本、截图与复现步骤。

## 致谢

谢谢每一个愿意把时间慢下来坐一会儿的人；也谢谢 Three.js、Open-Meteo、Microsoft WebView2，以及让文字有表情的 ZCOOL KuaiLe 和 LXGW WenKai。

<p align="center"><sub>风栖四时 v2.4 · 独立制作，慢慢长大。 · 2026-12-29</sub></p>
