# 素材工作台

Node 22 下执行 `npm ci`、`npm run dev`，打开 http://127.0.0.1:35089/ 。A、D 移动赤狐，空格切换霞桥与月阁。此工程保留固定步长场景和姿态素材，战斗规则、AI、计分与结算留给开发者实现。

- src/art.ts 中的 landscape(context, 1 或 2) 生成静态纸景，petals(context, 帧号) 绘制落花。舞台落脚线 y=562。
- src/puppet.ts 的 puppet(context, actor, 角色编号, 帧号) 以局部原点为脚底。编号 0、1、2 分别为赤狐、玄鸦、金狴。绘制前平移并按朝向设置 scale，完成后 restore。
- actor 包含姿态 pose、动作帧 t、跳高 y 与受击闪白计数 flash。支持 idle、walk、cut、guard、dodge、hurt、strike、heavy、down。
- 在 src/main.ts 的固定更新点读取每帧输入，建议另建纯逻辑模块，先实现 6→2→4→0，再补判定框、状态机、对手策略和两关结算。每次修改后执行 npm run build 并刷新。

权利信息见上级 SOURCES.md 和 licenses 目录。
