# 纸偶比武 · 灯影擂台

赤狐要先过霞桥，再登月阁。两关各有 60 秒。看准对方收刀的空当出手，守住体力，争取把一整关打成一串连击。

![标题画面](evidence/01-title.jpg)

## 快速试玩

已附干净构建的成品。用 Node.js 22 在解压目录运行以下两行，无需联网安装依赖。

```sh
cd solution
node serve.mjs
```

用桌面 Chromium 访问 [本地游戏](http://127.0.0.1:35088/)。网页依赖 ES 模块，直接双击 HTML 无法加载。操作结束用 Ctrl+C 停止当前服务。若端口被占用，在命令前设环境变量 PORT=0 自动分配端口，按终端显示地址访问。

**第一次玩**　回车开局，先按住 K 蓄满六格。等玄鸦走到刀尖附近，保持 K，间隔约 0.4 秒点三次 J。接着等两格体力亮起再出招。第二关见到「霸体重斩」时保持格挡，等刀弧消失再反攻。只防守会被消耗，时限到了也会输。

|键位|操作|
|---|---|
|Enter 或点击红色按钮|开场、下一关、继续或结算后重来|
|A / D、W|左右走、起跳。角色自动转向，可空中出刀|
|J|每次按下出刀，耗 4 点。持续按键不会自动连发|
|K|地面按住格挡，每 18 帧恢复 2 点，仍会扣少量气血|
|L|地面后撤，前 13 帧无敌，冷却 52 帧|
|P、R、M|暂停或继续、从第一关重开、开关音效。正常游戏窗口失焦自动暂停|

## 重建环境

已验证 macOS arm64、Node.js 22.22.3、npm 10.9.8、Playwright 1.66.0 配套的 Chromium Headless Shell 160.0.8195.19。需要可显示简体中文的系统字体。两个工程各有独立锁文件和 TypeScript 配置，首次安装需访问 npm 和 Playwright 下载源。无后端账号、环境密钥或运行时 CDN。两端均使用 TypeScript 5.9.3 与 Phaser 3.90.0。开发命令构建一次并启动本地静态服务，修改后需重新构建并刷新。

在两个终端分别从解压目录执行。

```sh
cd starter
npm ci
npm run dev
# http://127.0.0.1:35089/
```

```sh
cd solution
npm ci
npm run build
npm run dev
# http://127.0.0.1:35088/
```

## 可执行验收

用另一个终端在已安装依赖的 solution 目录执行。Linux 最小系统需另备 Chromium 系统依赖及中文字体。

```sh
npx playwright install chromium --only-shell
npm test
npm run live
npm run workshop
```

- npm test 会重建成品并执行 T1–T12 和 B1–B8。脚本自启随机回环端口，失败退出非零。截图默认写进 solution/shots，终端逐项输出关卡、帧号、操作、期望与实测。可用 `npm test > replay.log` 留存。
- npm run live 在正常速度下使用键盘，打过两关后重开、待机失败、再次开局。时机受系统调度影响，断言胜负与复位。精确分数以固定步进回放为准。
- npm run workshop 需要 starter 已执行 npm run build 或 npm run dev。使用同一套 Playwright 依赖实测素材工作台 S1。
- 游戏入口是普通根路径。只有自动化测试用 `/?step`，该模式等待外部时钟。两者共用同一输入和战斗代码，`window.arena.read()` 返回状态副本。步进模式仅额外提供 step(n) 推进逻辑帧。

## 文件索引

|入口|用途|
|---|---|
|[原始题面](brief/ORIGINAL.md) · [细化规则](brief/README.md)|开发目标、帧表、碰撞框、分数与关卡|
|[起始工程](starter/README.md) · [参考实现](solution/README.md)|开发起点、素材接口与成品源码导览|
|[验收映射](ACCEPTANCE.md) · [Agent 试玩评分表](AGENT.md)|前置条件、操作、通过阈值与失败条件|
|[设计与实测记录](ITERATIONS.md) · [测试日志](evidence/test.log) · [实时试玩](evidence/live.log)|改版依据、两类回放和关键截图|
|[来源授权](SOURCES.md) · [许可证目录](licenses/)|原创许可、依赖清单、原文及署名|
