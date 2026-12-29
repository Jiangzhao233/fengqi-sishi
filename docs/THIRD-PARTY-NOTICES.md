# 风栖四时 v2.4 · 第三方组件与字体声明

本文件汇总《风栖四时》v2.4 与静态发布页涉及的第三方组件、字体与数据来源。它不改变《风栖四时》原创部分的使用与分享许可（见 [LICENSE-风栖四时.md](LICENSE-风栖四时.md)）。各第三方仍按其自己的许可授权。

## 一览

| 名称 | 用途 | 许可 / 声明 | 随附文件 |
| --- | --- | --- | --- |
| Three.js | 3D 草地、树、角色等场景渲染 | MIT，Copyright © 2010–2025 three.js authors | [Three.js-MIT.txt](assets/licenses/Three.js-MIT.txt) |
| Microsoft WebView2 | Windows 版的内嵌网页运行时 | Microsoft 随附的 LICENSE 与 NOTICE | [WebView2-LICENSE.txt](assets/licenses/WebView2-LICENSE.txt) · [WebView2-NOTICE.txt](assets/licenses/WebView2-NOTICE.txt) |
| ZCOOL KuaiLe（站酷快乐体） | 发布页标题与部分图文标题 | SIL Open Font License 1.1，Copyright 2018 The ZCOOL KuaiLe Project Authors | [ZCOOLKuaiLe-OFL.txt](assets/licenses/ZCOOLKuaiLe-OFL.txt) |
| LXGW WenKai TC（霞鹜文楷 TC） | 发布页与图文的正文手写感字体 | SIL Open Font License 1.1，Copyright 2024 The LXGW WenKai Project Authors | [LXGWWenKaiTC-OFL.txt](assets/licenses/LXGWWenKaiTC-OFL.txt) |
| Noto Serif SC（思源宋体） | 当前「柔光墨边」风格发布页的标题、正文与数字 | SIL Open Font License 1.1，Copyright © 2017–2023 Adobe；Noto 是 Google Inc. 的商标 | [NotoSerifSC-OFL.txt](assets/licenses/NotoSerifSC-OFL.txt) |
| Open-Meteo | 可选的当地天气与城市名地理编码 | 天气数据 CC BY 4.0；免费非商业 API 条款 | [Open-Meteo Terms & Privacy](https://open-meteo.com/en/terms) · [Licence](https://open-meteo.com/en/licence) |

## Three.js — MIT

发布页使用到的 Three.js 许可全文如下；随发布页保存的副本见 [Three.js-MIT.txt](assets/licenses/Three.js-MIT.txt)。

```text
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## Microsoft WebView2

Windows 版使用系统 Microsoft Edge WebView2 Runtime。发布包随附 Microsoft 的 `LICENSE.txt` 与 `NOTICE.txt`；发布页在 [assets/licenses/](assets/licenses/) 保留了同一份文本：

- [WebView2-LICENSE.txt](assets/licenses/WebView2-LICENSE.txt)
- [WebView2-NOTICE.txt](assets/licenses/WebView2-NOTICE.txt)

完整第三方组件清单以 NOTICE 原文为准。WebView2 Runtime 本身不由本项目再分发；Windows 用户使用系统或微软官方安装的运行时。

## 字体 — SIL Open Font License 1.1

发布页与图文物料使用：

- **ZCOOL KuaiLe** — Copyright 2018 The ZCOOL KuaiLe Project Authors（<https://github.com/googlefonts/zcool-kuaile>）
- **LXGW WenKai TC** — Copyright 2024 The LXGW WenKai Project Authors（<https://github.com/lxgw/LxgwWenkaiTC>）
- **Noto Serif SC** — Copyright © 2017–2023 Adobe；Noto is a trademark of Google Inc.（<https://fonts.google.com/noto/specimen/Noto+Serif+SC>，当前墨边风格发布页所用宋体）

三者均按 **SIL Open Font License, Version 1.1** 授权。许可全文分别见 [ZCOOLKuaiLe-OFL.txt](assets/licenses/ZCOOLKuaiLe-OFL.txt)、[LXGWWenKaiTC-OFL.txt](assets/licenses/LXGWWenKaiTC-OFL.txt) 与 [NotoSerifSC-OFL.txt](assets/licenses/NotoSerifSC-OFL.txt)。

当前墨边风格发布页实际加载的是 **Noto Serif SC** 的 WOFF2 网页子集 `noto-serif-sc-site.woff2`（`assets/fonts/`），由原 TTF 按页面用字裁剪；ZCOOL KuaiLe 与 LXGW WenKai TC 的旧版子集仍保留作兼容。版权与 OFL 许可不变；字体本身不单独售卖。OFL 允许随软件/文档嵌入与再分发，条件包括保留版权与许可声明、不得单独出售字体等，详见原文。

## Open-Meteo — 天气数据

「当地天气同步」是可选功能。只有用户主动选择位置或输入城市名时，应用才会向 Open-Meteo 发送请求。天气数据由 [Open-Meteo.com](https://open-meteo.com/) 提供，依据 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可使用（按其免费非商业 API 条款）。本软件与 Open-Meteo 没有隶属、合作或背书关系。数据可能存在误差、延迟或不可用，请以官方气象信息为准。

## 其他说明

- Android APK、macOS 归档、iPhone Xcode 工程以及其中的运行时/开源组件，可能各自带有随包的许可文件；请同时保留并遵守包内声明。例如 macOS 归档随附的 `LICENSES.chromium.html` 等。
- 发布页的代码、文案、版式与截图由项目准备；其中所用画面来自《风栖四时》v2.4 与本地抓帧；墨边首屏的草浪底图来自 GPT 制作的「柔光墨边版」封面素材。截图仅用于展示软件。
- 本声明不构成法律意见。如发现遗漏或归属有误，请通过发布页的反馈渠道联系，我们会尽快更正。

最后更新：2026-12-29
