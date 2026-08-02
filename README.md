# Project Pattern (The Pattern App Clone)

> **A High-Precision Astrological Insights, Timing Cycles & Human Compatibility Platform.**  
> 一个结合高精度天体过运推算 (Astrological Transits)、双人合盘 (Synastry Matrix) 与深层心理学洞察 (Psychological Insights Cards) 的全栈运势与人际羁绊应用。

---

## 🌟 核心特色与架构 (Key Features)

### 1. 个人模式光谱 (Your Pattern Spectrum)
- **多维心理学解析**: 包含 *Identity (自我认同)*、*Emotional Depth (情感深层)*、*Ideal Partner (理想伴侣)*、*Life Path (人生天命)*、*Worldview (世界观)* 5 大领域。
- **深层导读与 Audio Insights**: 提供沉浸式深度文字读物与 **Audio Reflection (语音引导)** 模拟。

### 2. 实时生命周期与时机推算 (Personal & World Timing Engine)
- **天体过运推算**: 跟踪木星、土星、天王星、海王星、冥王星相较于本命盘的实时相位。
- **周期阶段判断**:
  - `Direct Impact`: 容许度 $\le 1.0^\circ$ 核心冲击/高峰期，实时倒计时。
  - `Peak`: 核心作用期。
  - `Building`: 能量凝聚阶段。
- **World Timing (全球集体运势)**: 实时广播时代大运（如冥王星入水瓶座、海王星入白羊座）及集体创造力氛围指数。

### 3. 关系羁绊检查器 (Bond Check & Synastry Matrix)
- **5 维度合成评分**:
  - `Emotional Sanctuary` (情感共鸣)
  - `Magnetic Chemistry` (吸引力磁场)
  - `Intellectual Flow` (沟通默契)
  - `Karmic Stability` (长期纽带)
  - `Growth Friction` (磨合挑战)
- **Bond 评级体系**: `Soulmate`, `Extraordinary`, `Powerful`, `Dynamic`, `Meaningful`, `Complex`, `Challenging`。
- **多视角体验**: 支持切换 `Shared Dynamics` (共同视角)、`Person A (你的视角)`、`Person B (对方视角)`。

### 4. 交互式矢量星盘轮盘 (Interactive Chart Wheel Visualizer)
- 矢量 SVG 渲染黄道 12 宫、行星 Symbols 及内部 Aspect 连线，可实时查看各星体精细度数。

---

## 🛠️ 技术栈 (Tech Stack)

- **Frontend Framework**: React 18 + Vite
- **Styling & Theme**: Tailwind CSS + Cyber-Obsidian Dark Glassmorphism Aesthetic (`#070810`)
- **Icons & Visuals**: Lucide React
- **Astrological Calculation Core**: Ephemeris-based math engine for planetary longitudes, Ascendant, RAMC & Synastry matrix

---

## 🚀 快速启动 (Quick Start)

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```
访问地址: `http://localhost:3000`

### 3. 构建生产包
```bash
npm run build
```

---

## 📁 目录结构 (Project Layout)

```text
project-pattern/
├── README.md                           # 项目主说明文档
├── package.json                        # 项目依赖与脚本配置
├── vite.config.js                      # Vite 配置文件
├── index.html                          # 入口 HTML
└── src/
    ├── App.jsx                         # 主应用入口与 Tab 导航
    ├── index.css                       # 全局样式与 Tailwind / 动画指令
    ├── engine/
    │   ├── astrologyEngine.js          # 高精度黄道星体、相位与过运推算引擎
    │   └── bondEngine.js               # 双人合盘、5维打分与 Bond 评级矩阵
    ├── data/
    │   └── patternDataEngine.js        # 心理学 Pattern 卡片库与周期数据
    └── components/
        └── pattern/
            ├── PatternHeader.jsx       # 顶部 Profiles 切换与工具栏
            ├── YourPatternTab.jsx      # 个人 Pattern 模式卡片流与 Audio Modal
            ├── TimingTab.jsx           # 个人 Timing 与 World Timing 页面
            ├── BondsTab.jsx            # Bond 关系检查器与视角切换
            ├── WorldTab.jsx            # 全球运势广播与星象仪表盘
            ├── ChartWheelModal.jsx     # SVG 交互星盘轮盘 Modal
            └── AddPersonModal.jsx      # 自定义生辰星盘录入 Modal
```

---

## 📄 许可协议 (License)

Copyright © 2026 Project Pattern. All rights reserved.
