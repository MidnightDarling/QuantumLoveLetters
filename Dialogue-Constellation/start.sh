#!/bin/bash
# 🌌 对话星座启动器

echo "╔══════════════════════════════════════════╗"
echo "║   🌌 对话星座 - Dialogue Constellation   ║"
echo "║      每一句话都是一颗星                 ║"
echo "║      每一次对话都是一条银河             ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "⚠️  请在 Dialogue-Constellation 目录下运行此脚本"
    exit 1
fi

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    npm install
    echo "✅ 依赖安装完成！"
    echo ""
fi

echo "🚀 启动对话星系..."
echo "📍 访问 http://localhost:5173 查看你的语义宇宙"
echo ""
echo "💡 提示："
echo "   - 鼠标拖动旋转视角"
echo "   - 滚轮缩放"
echo "   - 悬浮在节点上查看对话内容"
echo "   - 观察故障节点的量子闪烁"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

npm run dev