# 蓝色光标：AI转型决策模拟器

基于真实商业案例的互动式决策模拟游戏，体验中国营销巨头蓝色光标从传统营销到AI创新先锋的战略转型历程。

## 🎯 游戏特色

- **真实案例改编**: 基于蓝色光标真实AI转型历程设计
- **多维度决策**: 4个核心指标 × 5个关键决策点
- **动态反馈系统**: 实时指标变化与可视化展示
- **多种结局**: 根据决策路径获得不同的转型结局
- **现代界面**: 响应式设计，支持桌面和移动端

## 🚀 技术栈

- **React 18** - 现代化UI框架
- **TypeScript** - 类型安全开发
- **Vite** - 快速构建工具
- **Tailwind CSS** - 原子化CSS框架
- **React Hooks** - 状态管理

## 📦 安装和运行

### 环境要求

- Node.js 16+ 
- npm 7+

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 项目结构

```
src/
├── components/          # React组件
│   ├── GameHeader.tsx   # 游戏头部
│   ├── MetricsDashboard.tsx  # 指标面板
│   ├── DecisionCard.tsx # 决策卡片
│   └── GameEnding.tsx   # 结局界面
├── hooks/              # 自定义Hooks
│   └── useGameState.ts # 游戏状态管理
├── types/              # TypeScript类型定义
│   └── game.ts         # 游戏数据类型
├── data/               # 游戏数据
│   └── gameData.ts     # 蓝色光标案例数据
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 🎮 游戏机制

### 核心指标

1. **市值/估值** (📈) - 反映市场对公司价值的认可
2. **创新指数** (🚀) - 衡量公司技术创新能力
3. **组织活力** (⚡) - 评估团队士气和执行力
4. **风险承受度** (🎯) - 测量公司面对不确定性的能力

### 决策路径

游戏包含5个关键决策点，覆盖蓝色光标AI转型的完整历程：

1. **ChatGPT冲击波** - 初期战略响应
2. **战略路径抉择** - 渐进vs革命式转型
3. **组织变革风暴** - 四类外包暂停令
4. **技术路径分叉** - 自研vs合作策略  
5. **未来布局** - AI原生商业模式探索

### 结局系统

根据最终指标表现，可能获得以下结局：

- 🏆 **AI转型先锋** - 全面成功的转型典范
- 🎯 **稳健转型者** - 平衡稳妥的转型模式
- 🚀 **技术创新领袖** - 技术驱动的创新典型
- 🛡️ **谨慎生存者** - 过度保守的风险案例

## 🔧 开发说明

### 自定义游戏数据

可以通过修改 `src/data/gameData.ts` 文件来自定义游戏内容：

```typescript
export const gameData: GameData = {
  gameTitle: "您的游戏标题",
  gameDescription: "游戏描述",
  initialState: {
    // 初始指标值
  },
  decisionPoints: [
    // 决策点数据
  ],
  endings: [
    // 结局配置
  ]
}
```

### 主题定制

可以通过修改 `tailwind.config.js` 中的颜色配置来自定义主题：

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* 主色调 */ },
      market: { /* 市值指标颜色 */ },
      innovation: { /* 创新指标颜色 */ },
      // ...
    }
  }
}
```

## 📱 部署

项目支持多种部署方式：

### Vercel (推荐)

```bash
# 安装Vercel CLI
npm i -g vercel

# 部署到Vercel
vercel
```

### Netlify

```bash
# 构建项目
npm run build

# 上传dist文件夹到Netlify
```

### 其他静态托管

构建生成的 `dist` 文件夹可以部署到任何静态文件托管服务。

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 🎓 教育价值

本游戏适用于：

- 商学院MBA案例教学
- 企业管理培训
- 战略决策模拟
- AI转型主题学习

通过互动式体验，帮助用户深入理解：
- 数字化转型的复杂性
- 战略决策的权衡关系
- 组织变革的挑战
- 技术革命中的机遇与风险