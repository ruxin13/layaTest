# LayaAir 微信小游戏项目

基于 LayaAir 3.x 的微信小游戏项目骨架，使用 TypeScript 开发。

## 目录结构

```
├── .laya              # LayaAir 工程标识文件
├── .vscode/           # VS Code 配置（推荐用 VS Code 写代码）
├── assets/            # 项目资源（场景、图集、贴图等）
│   └── resources/     # 需在代码中加载的资源请放此目录
├── bin/               # 本地运行与编译输出
│   ├── index.html     # 本地调试入口
│   ├── js/            # 编译后的 TS → JS
│   └── libs/          # 引擎库（由 IDE 或构建生成）
├── engine/            # 引擎类型声明（IDE 创建项目时会生成）
├── src/               # TypeScript 源码
│   ├── GameConfig.ts  # 游戏配置（设计宽高、缩放模式等）
│   └── scripts/      # 业务脚本（如 Main 入口）
├── package.json
├── tsconfig.json
└── README.md
```

## 开发流程

### 1. 使用 LayaAir IDE（推荐）

1. 安装 [LayaAir IDE](https://layaair.com/)。
2. 用 IDE 打开本项目根目录（选择含 `.laya` 的目录）。
3. 在 IDE 中配置「项目设置」：设计宽高、启动场景、引擎版本等。
4. 在 IDE 中编辑场景、绑定脚本，使用「运行」进行本地调试。
5. 发布微信小游戏：菜单「构建发布」→ 选择「微信小游戏」→ 用微信开发者工具打开发布目录。

### 2. 仅用 VS Code + 命令行

1. 安装依赖：`npm install`
2. 编译 TS：`npm run build`（输出到 `bin/js/`）
3. 引擎库需自行从 LayaAir 官网或 npm 获取并放到 `bin/libs/`，或用 IDE 发布一次以生成完整 bin。

## 微信小游戏说明

- 发布后会在输出目录生成 `game.js`、`game.json`、`project.config.json`、`weapp-adapter.js` 等，用微信开发者工具打开该目录即可预览和上传。
- 本地包体积限制 4MB，超出部分需使用 [分包加载](https://layaair.com/3.x/doc/released/miniGame/wechat/readme.html)。
- 入口处已预留微信小游戏适配逻辑（`MiniAdpter.init()`），在 IDE 发布为微信小游戏时会自动接入。

## 参考

- [LayaAir 官方文档](https://layaair.com/3.x/doc/)
- [微信小游戏发布说明](https://layaair.com/3.x/doc/released/miniGame/wechat/readme.html)
