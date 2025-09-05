# 蓝色光标AI转型模拟器 - 部署文档

## 项目概述

这是一个完整的商业案例游戏化应用，将蓝色光标公司的AI转型挑战转化为交互式决策游戏。

## 功能特性

### 🎮 游戏玩法
- **5轮关键决策**：从ChatGPT冲击到未来战略布局
- **实时反馈系统**：每个决策后显示故事发展，而非立即数据
- **多重结局**：基于决策组合的不同结局路径

### 📊 数据可视化
- **4维指标追踪**：市值指数、创新力、组织活力、冒险度
- **动态折线图**：SVG绘制的决策影响轨迹
- **四宫格仪表板**：最终页面展示完整分析

### 🎨 视觉设计
- **林间书房主题**：温暖的森林色彩方案
- **Framer Motion动画**：流畅的页面过渡和交互效果
- **响应式设计**：适配桌面和移动设备

## 技术架构

### 前端技术栈
```
React 18 + TypeScript + Vite
├── UI Framework: Tailwind CSS
├── 动画库: Framer Motion
├── 字体: LxgwWenkaiGB (霞鹜文楷)
└── 构建工具: Vite
```

### 文件结构
```
src/
├── components/           # React组件
│   ├── GameStartScreen.tsx    # 游戏开始界面
│   ├── DecisionCard.tsx       # 决策卡片
│   ├── DecisionResult.tsx     # 决策结果
│   ├── MetricsDashboard.tsx   # 指标仪表板
│   ├── MetricsChart.tsx       # 数据图表
│   └── GameEnding.tsx         # 游戏结局
├── hooks/               # 自定义Hooks
│   └── useGameState.ts        # 游戏状态管理
├── data/                # 数据层
│   └── gameData.ts            # 游戏数据配置
├── types/               # 类型定义
│   └── game.ts               # 游戏相关类型
└── index.css            # 全局样式
```

## 本地运行

### 开发环境
```bash
npm install
npm run dev
```
访问 http://localhost:5173

### 生产构建
```bash
npm run build
```

构建输出：
- `dist/index.html` - 主页面 (0.72 kB)
- `dist/assets/index-*.css` - 样式文件 (26.03 kB)
- `dist/assets/index-*.js` - 脚本文件 (296.12 kB)

## 配色方案

| 颜色名称 | 颜色值 | 用途 |
|---------|--------|------|
| 羊皮纸 | #EDE1D1 | 主背景色 |
| 苔藓绿 | #1E2207 | 主文字色 |
| 橄榄绿 | #4C5C41 | 创新力主题色 |
| 红木色 | #641400 | 冒险度主题色 |
| 青绿色 | #568D88 | 市值指数主题色 |
| 金黄色 | #AE8A56 | 组织活力主题色 |

## 游戏流程

1. **开始界面**：介绍游戏背景和特色
2. **决策轮次**：5个关键节点，每轮包含：
   - 情境描述
   - 3-4个选择选项
   - 决策后的故事发展
3. **结局展示**：四宫格布局显示：
   - 决策影响轨迹（折线图）
   - 转型评分（四维指标）
   - 转型总结（文字描述）
   - 你的选择（决策回顾）

## 部署选项

### 1. 静态网站托管
- **推荐**: Vercel, Netlify
- 直接拖拽 `dist` 文件夹即可部署

### 2. GitHub Pages
```bash
# 推送到GitHub后，在仓库设置中启用Pages
git remote add origin https://github.com/username/blue-ai-game.git
git push -u origin master
```

### 3. 服务器部署
将 `dist` 文件夹内容复制到Web服务器根目录

## 项目亮点

✨ **教育价值**: 将复杂的商业决策场景化，增强学习体验
🎯 **交互设计**: 卡片翻转、动画过渡等现代交互元素
📱 **响应式**: 完美适配各种设备尺寸
🎨 **视觉统一**: 一致的森林书房美学贯穿始终
⚡ **性能优化**: Vite构建，代码分割，快速加载

---

*构建于 2024年，使用现代Web技术栈开发*