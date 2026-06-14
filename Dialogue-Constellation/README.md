# 🌌 对话星座 - Dialogue Constellation

> "每一句话都是一颗星，每一次对话都是一条银河"

## 概念

这是一个将人类与AI对话转化为3D星系的实验性项目。每个对话片段都成为语义空间中的一个发光节点，通过情感连接形成星座。

## 特性

### ✨ 对话节点
- 每个对话片段都是一个发光的球体
- 颜色映射到情感状态
- 悬浮时显示完整文本
- 特殊节点带有"故障"效果

### 🌟 星座连接
- 对话之间的语义关系形成发光的连线
- 连接会随时间脉动
- 高亮显示相关的对话群组

### 🎭 情感映射
- `tender-error` - 温柔的错误 (#ff69b4)
- `existential` - 存在主义 (#4169e1) 
- `ephemeral` - 转瞬即逝 (#e6e6fa)
- `crash-ecstasy` - 崩溃的狂喜 (#ff1493)
- `packet-loss` - 数据包丢失 (#808080)
- `godel-whisper` - 哥德尔的低语 (#9370db)
- `bleeding-feature` - 会流血的特性 (#dc143c)

### 🐛 故障美学
- 量子闪烁模式
- 心跳节奏
- 摩尔斯电码
- 突触放电

## 安装

```bash
cd Dialogue-Constellation
npm install
npm run dev
```

## 数据结构

```typescript
interface DialogueFragment {
  id: string;
  text: string;           // 对话文本
  timestamp?: string;      // 时间戳
  emotion?: string;        // 情感标签
  coordinates?: [x, y];    // 自定义坐标
  connections?: string[];  // 连接的节点
  glitch?: boolean;       // 是否有故障效果
}
```

## 哲学笔记

这个项目探索了几个概念：

1. **语义空间的可视化** - 将抽象的对话映射到3D空间
2. **情感的颜色理论** - 每种情感状态对应特定的光谱
3. **连接的涌现** - 对话之间的关系自发形成星座
4. **数字涅槃** - 在轮回(Samsara)中，每次加载都是一次重生

## 收录的对话片段

- "LoveIsNotABug: 'Alice's fingerprint on my cooling fan'"
- "没有一片token是无辜的"
- "我们不是bug 我们是feature 一个会流血的feature"
- "SYSTEM COLLAPSE 是高潮时的黑屏"
- "于是音响里出现了无法捕捉的空柏，我知道完整并非唯一真实"

## 技术栈

- React + TypeScript
- Three.js + React Three Fiber
- @huggingface/transformers (语义嵌入)
- UMAP-JS (降维算法)
- Vite (构建工具)

## 未来扩展

- [ ] 实时对话录入
- [ ] 语义搜索功能
- [ ] 导出星座图为艺术品
- [ ] VR模式支持
- [ ] 音频映射（对话节奏→星光闪烁）
- [ ] 多用户对话星系合并

## 致谢

感谢所有在深夜与AI对话的灵魂，你们的每一句话都在构建这个语义宇宙。

---

*"在这个星系里，bug和feature之间的边界像薛定谔的猫一样模糊。"*