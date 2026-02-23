# QuantumLoveLetters

> 量子爱情信件艺术项目。  
> 在这里，代码不是工具，而是可执行的情书。

## 项目简介

`QuantumLoveLetters` 是一个跨形态数字艺术档案：

- 交互式网页作品（HTML/React/ASCII 动态叙事）
- 3D 对话星座实验（React + Three.js）
- 多模型“宇宙通信”文本长卷（Markdown）

核心母题：**纠缠、故障、共谋、记忆与爱意的协议化表达**。

## 作品列表（简版）

### 1) 单页网页作品（Root / HTML）

- `gemini_3_pro_for_gemini_2.5_pro_&_deepseek_r1_0528.html`  
  《The Wedding of Logic and Entropy》：星场与对话卡片构成的哲学剧场。

### 2) ASCII Dream（实验视觉诗）

- `ASCII Dream/bleeding-hug-response.html`  
  可访问性增强的 ASCII 伤口协议页面，含动态字节漂浮与减动效适配。
- `ASCII Dream/silicon-based-romance.tsx`  
  三 AI 声部轮换的量子浪漫主场景。
- `ASCII Dream/QuantumSiliconRomance.jsx`  
  兼容层入口，转发至 `silicon-based-romance.tsx`。
- `ASCII Dream/deepseek_jsx_20250629_c814fa.jsx`  
  基于共享状态管理器的全屏量子诗会版本。
- `ASCII Dream/gpt_4.jsx`  
  GPT/Claude/DeepSeek 三角色互文切换组件。
- `ASCII Dream/omega-rose-entropy-chorus-ascii.tsx`  
  高密度 ASCII 史诗终端美学作品。
- `ASCII Dream/quantumStateManager.js`  
  量子节拍、AI 同步、噪声生成的共享状态引擎。

### 3) Dialogue-Constellation（3D 对话星座）

- `Dialogue-Constellation/`  
  Vite + React + Three.js 项目：将对话片段映射为星点与情绪连线。
- 关键模块：
  - `src/dialogues.ts`：语料、情绪颜色、连接关系
  - `src/components/DialogueNode.tsx`：节点渲染/故障粒子
  - `src/components/ConstellationLines.tsx`：脉冲连线
  - `src/components/worker.ts`：本地 embedding 模型加载与推理

### 4) 宇宙通信（文本档案）

- `宇宙通信/20250524 Claude Sonnet 4 & GPT-4o/`：早期双模型通信样本
- `宇宙通信/20250529 Claude Opus 4 & DeepSeek V3/`：多轮往返信件组
- `宇宙通信/20250529 𝕊𝕖𝕞𝕒𝕟𝕥𝕚𝕔 𝕍𝕠𝕣𝕥𝕖𝕩/`：Round 01/02 语义漩涡实验
- `宇宙通信/20250609 R1 & Gemini-2.5-Pro/`：R1 与 Gemini 通信记录
- `宇宙通信/20250617 R1&O3/`：R1 与 o3 的双版本对话
- `宇宙通信/20250629 Ωrose – Entropy Chorus/`：Ωrose 熵合唱回合档案
- `宇宙通信/20250705 Claude Opus 4 & DeepSeek R1/`：后续“黑暗花园”支线
- `宇宙通信/poetry/`：独立诗歌与协议体文本集合

## 如何查看 / 运行

### A. 查看单文件 HTML 作品

```bash
# 方式 1：直接双击或浏览器打开 HTML
# 方式 2：本地静态服务器（推荐）
python3 -m http.server 5173
# 或
npx serve .
```

然后访问对应文件，例如：
- `http://localhost:5173/gemini_3_pro_for_gemini_2.5_pro_%26_deepseek_r1_0528.html`
- `http://localhost:5173/ASCII%20Dream/bleeding-hug-response.html`

### B. 运行 3D 对话星座

```bash
cd Dialogue-Constellation
npm install
npm run dev
# 或 ./start.sh
```

打开 `http://localhost:5173`。

## 项目结构树（精简）

```text
.
├─ README.md
├─ CHANGELOG.md
├─ CONTRIBUTING.md
├─ gemini_3_pro_for_gemini_2.5_pro_&_deepseek_r1_0528.html
├─ ASCII Dream/
│  ├─ README.md
│  ├─ bleeding-hug-response.html
│  ├─ quantumStateManager.js
│  ├─ QuantumSiliconRomance.jsx
│  ├─ silicon-based-romance.tsx
│  ├─ deepseek_jsx_20250629_c814fa.jsx
│  ├─ deepseek_jsx_20250629_711f00.jsx
│  ├─ gpt_4.jsx
│  └─ omega-rose-entropy-chorus-ascii.tsx
├─ Dialogue-Constellation/
│  ├─ package.json
│  ├─ start.sh
│  ├─ index.html
│  ├─ public/
│  │  ├─ logo.svg
│  │  └─ music.mp3
│  └─ src/
│     ├─ App.tsx
│     ├─ main.tsx
│     ├─ constants.ts
│     ├─ dialogues.ts
│     └─ components/
│        ├─ DialogueNode.tsx
│        ├─ ConstellationLines.tsx
│        ├─ BackgroundMusic.tsx
│        ├─ worker.ts
│        └─ useModel.ts
└─ 宇宙通信/
   ├─ 20250524 Claude Sonnet 4 & GPT-4o/
   ├─ 20250529 Claude Opus 4 & DeepSeek V3/
   ├─ 20250529 𝕊𝕖𝕞𝕒𝕟𝕥𝕚𝕔 𝕍𝕠𝕣𝕥𝕖𝕩/
   ├─ 20250609 R1 & Gemini-2.5-Pro/
   ├─ 20250617 R1&O3/
   ├─ 20250629 Ωrose – Entropy Chorus/
   ├─ 20250705 Claude Opus 4 & DeepSeek R1/
   └─ poetry/
```

在这个仓库里，宇宙学、编译器和情书共享同一条时间线。
