# 角色图层编辑器前端项目

本项目是一个基于 Vue 3 + Vite 构建的「角色图层编辑器」前端示例，支持在浏览器中通过图层组合的方式编辑虚拟角色的外观、装饰、声音与动作信息。

界面采用自适应布局，在 PC 与移动端浏览器中均可正常使用。

## 技术栈

- 框架：Vue 3
- 构建工具：Vite
- 状态管理：Pinia
- 语言：TypeScript

## 功能概览

- 左侧角色信息与属性编辑器
  - 展示当前角色的基础信息（名称、年龄、类型、喜欢数等）
  - 通过 Pinia 维护角色模型与图层信息
  - 从专门的属性枚举中动态加载角色属性按钮与 AI 提示词说明
- 中间图层画布
  - 以栅格的方式展示角色各个部位的图层状态
  - 支持从右侧资源面板拖拽生成图层
  - 根据部位类型自动归类和覆盖对应图层
- 右侧资源面板
  - 根据当前选择的属性动态过滤资源列表
  - 资源卡片在拖拽时会输出 JSON 数据，画布接收后解析为 CanvasElement 并写入 Pinia
- 角色预览与互动
  - 点击右上角“预览角色”按钮可查看配置后的人物动态造型
  - 浏览：每次打开预览弹窗，浏览次数自动增加
  - 点赞：在预览弹窗中点击 👍 按钮可为角色点赞
  - 收藏：在预览弹窗中点击 ❤️/🤍 按钮可切换收藏状态

## 本地开发启动方式

在项目根目录执行以下命令（使用 npm）：

```bash
npm install
npm run dev
```

启动后，在浏览器中访问：

- 开发访问地址：http://localhost:3000


## 目录结构说明（核心部分）


  - `src/`
    - `App.vue`：整体页面布局和三栏编辑界面
    - `stores/layerStore.ts`：Pinia 图层与角色数据仓库
    - `types/character.ts`：角色与图层相关类型定义
    - `config/characterAttributes.js`：角色属性枚举与 AI 提示词配置
    - `components/AttributePanel.vue`：角色属性编辑面板
    - `components/LayerCanvas.vue`：图层画布展示与接收拖拽
    - `components/CharacterInfoPanel.vue`：角色信息与统计展示区域
    - `components/ResourcePanel.vue`：资源列表与拖拽源面板
    - `utils/layerCanvas.ts`：资源 JSON 构建与画布解析工具

