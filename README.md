# AI 视频创作 · DSH 插件

左侧栏入口的 AI 视频创作工作台：把创意拆成分镜、生成可直接投喂视频模型的镜头提示词，并一键交给智能体继续制作。

插件本身不生成或渲染视频，也不调用模型 API；它负责前期的分镜与提示词拆解，成片由接手的智能体和你已有的模型、工具完成。

## 功能

- **两套风格分类**
  - 叙事短片：电影感、动漫、赛博朋克、水墨、黏土 3D、纪实
  - 知识讲解：参照 Vibe 知识大赏整理，44 套风格 / 8 个家族（东方、暗场概念、游戏、剪辑与纪实、明亮流行、图解与设计、印刷与纸、电影感）
- **分镜生成**
  - 叙事：景别 + 运镜 + 时长区间 + 画面描述 + 英文提示词
  - 知识讲解：六段叙事弧（钩子 → 事实锚点 → 机制拆解 → 反直觉转折 → 落点与出处）+ 呈现动作（配图推拉、逐句出字、数字计数、剖面对比、图标阵列、转场切分、线稿生长）
- **旁白 / 字幕稿**：叙事模式写旁白，知识模式写字幕（对应 Vibe 系无旁白、双语字幕的做法）
- **一键交接**：「用智能体创作」把包含创意、规格、分镜草稿、镜头提示词与任务清单的完整 brief 填进新会话的输入框，按 Enter 由智能体接手
- **草稿自动保存**：表单内容存在浏览器 localStorage，换会话不丢
- 单镜头时长 3 / 5 / 8 / 10 / 15 / 30 秒，比例 16:9 / 9:16 / 1:1

## 安装

### 插件市场

在 DSH 的插件市场搜索「AI 视频创作」或 `52huangyechao/ai-video-studio`，点击安装。上架信息见 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 列表。

### 命令行

从 GitHub Release 预构建包安装（无需本机 Git）：

```
dsh plugin --profile desktop add https://github.com/52huangyechao/ai-video-studio/releases/download/v1.0.0/ai-video-studio-1.0.0.tgz
```

也可从源码安装（需要本机已安装 Git）：

```
dsh plugin --profile desktop add github:52huangyechao/ai-video-studio
```

### 本地源码（开发）

这是一个本地 bundle（无构建步骤、无网络依赖、Host 半边为空）。克隆或下载本目录后，让 DSH 里的智能体执行：

```
plugin_manager install_bundle，target 指向本目录（或 .tgz 文件的绝对路径）
```

安装后：

- 左侧栏出现「AI 视频创作」图标（胶片框 + 播放键）
- 设置 → 插件 → AI 视频创作 → 「打开工作台」也能直接进入

依赖的客户端槽位：`sidebar.panellist`、`main`、`plugins.detail.actions`。

## 文件结构

| 文件 | 作用 |
|---|---|
| `package.json` | 包清单、`dsh.bundle` / `dsh.client` 声明 |
| `cordis.patch.yml` | 向 profile 插入插件行 |
| `index.js` | Host 半边（空实现，渲染全在 Client） |
| `client.js` | 页面、图标、样式、分镜生成、会话交接 |
| `locale/zh.json`、`locale/en.json` | 插件管理器里的标题与描述 |
| `icon.svg` | 插件图标 |
| `assets/icon-512.png` | 插件市场卡片图标 |

## 说明

- 版本号与页面底部 `build` 标记是两套编号：`build` 只用于确认界面是否刷新到最新代码。
- 本仓库是插件的唯一源码仓库；插件市场条目只负责指向这里。

## 隐私

插件不发起任何网络请求，不读取会话内容；草稿仅存在本机浏览器的 localStorage。
