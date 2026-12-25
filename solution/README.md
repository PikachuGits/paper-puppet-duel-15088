# 参考实现

Node 22 下直接 `node serve.mjs` 运行随附 dist，或 `npm ci` 后 `npm run dev`。浏览 http://127.0.0.1:35088/ 。源码修改后执行 `npm run build`。完整按键与验收命令见[总说明](../README.md)。

|文件|职责|
|---|---|
|src/main.ts|Phaser 3 场景、键盘边沿与按住状态、焦点、精灵、固定步长累加器及 Web Audio 短音效|
|src/rules.ts|独立战斗状态机、敌人策略、种子、动作表、框相交、连击与结算|
|src/art.ts、src/puppet.ts|纸景材质、关节纸偶、刀光与姿态|
|src/ui.ts|中文界面、预警条、数值、特效和结算|
|tests/sequence.mjs|固定序列与统一断言输出|
|tests/rules.mjs、tests/browser.mjs|纯逻辑逐帧测试与真实键盘步进回放|
|tests/live.mjs、tests/workshop.mjs|实时键盘试玩及起始工程检查|
|build.mjs、serve.mjs|复制引擎和许可，提供本地静态文件|

测试前安装依赖与浏览器。执行 `npx playwright install chromium --only-shell` 后运行 `npm test`。精确阈值见[验收映射](../ACCEPTANCE.md)。
