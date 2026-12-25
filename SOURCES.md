# 来源与授权

## 本题原创部分 · 1.0.0

《纸偶比武》项目制作方使用 AI 编程助手完成本题的程序、动作帧表、碰撞框、敌人策略、场景、纸偶造型、测试序列与文档。原始开发需求及验收文字由任务提供方提供，收录于 brief/ORIGINAL.md。交付方仅就其有权许可的原创部分，授予接收方及其获授权使用者全球、永久、非独占、免版税、可转授权的复制、使用、分发、展示、修改和衍生创作许可，包括商业用途、AI 模型训练、微调、评测、数据加工与改写。此授权不改变原题和第三方组件各自的权利归属与许可条件。

|内容|来源与生成方式|
|---|---|
|游戏、工作台、测试、构建与服务脚本|本项目 1.0.0 原创 TypeScript 和 JavaScript。dist 自有模块由各目录 src 编译产生|
|美术与动作|src/art.ts、puppet.ts、ui.ts 中几何图元、渐变、种子纸纹、关节和程序姿态。两个工程共享同源美术模块，无外部图片或角色素材|
|音效|solution/src/main.ts 在交互后用 Web Audio 振荡器生成短促音效，无音频样本与配乐|
|字体|由浏览器选用终端已有中文、衬线和无衬线字体。未打包字体文件，不同系统字形可能有差异|
|证据|本地自动脚本生成的状态日志和 Chromium 游戏画面截图。无生产数据、玩家采集、登录、凭据或远程分析|

## 锁定依赖

以两份 package-lock.json 中的 resolved 和 integrity 为下载与校验依据。下表覆盖两端锁文件全部包。dist/phaser.min.js 直接来自 phaser 的同名发行文件，随附引擎和事件库的 MIT 声明。仅在开发或测试中使用的工具通过 npm 安装，未打包工具本体。

|组件|作者或署名|用途|出处|许可原文|
|---|---|---|---|---|
|Phaser 3.90.0|Richard Davey、Phaser Studio Inc.|两端运行时|[npm](https://www.npmjs.com/package/phaser/v/3.90.0)|[MIT](licenses/phaser-MIT.txt)|
|eventemitter3 5.0.4|Arnout Kazemier|Phaser 事件库|[npm](https://www.npmjs.com/package/eventemitter3/v/5.0.4)|[MIT](licenses/eventemitter3-MIT.txt)|
|TypeScript 5.9.3|Microsoft Corp.|两端构建|[npm](https://www.npmjs.com/package/typescript/v/5.9.3)|[Apache-2.0](licenses/typescript-LICENSE.txt)|
|Playwright 1.66.0|Microsoft Corporation|成品测试|[npm](https://www.npmjs.com/package/playwright/v/1.66.0)|[Apache-2.0](licenses/playwright-LICENSE.txt) · [NOTICE](licenses/playwright-NOTICE.txt)|
|playwright-core 1.66.0|Microsoft Corporation|测试驱动|[npm](https://www.npmjs.com/package/playwright-core/v/1.66.0)|[Apache-2.0](licenses/playwright-core-LICENSE.txt) · [NOTICE](licenses/playwright-core-NOTICE.txt)|

外部运行环境由接收方另行安装，未分发二进制文件。实测使用 Node.js contributors 的 [Node.js 22.22.3](https://github.com/nodejs/node/blob/v22.22.3/LICENSE)（MIT 和随附组件许可）、npm 团队的 [npm 10.9.8](https://github.com/npm/cli/blob/v10.9.8/LICENSE)（Artistic-2.0）和 The Chromium Authors 的 [Chromium 160](https://chromium.googlesource.com/chromium/src/+/main/LICENSE)（BSD 类及随附组件许可）。浏览器由 Playwright 配套安装。分发修改版时请保留相关许可证及版权、署名声明。
