#!/bin/bash

# WSL2 环境下的 Next.js 开发服务器启动脚本
# 解决 HMR 问题

echo "🚀 启动 Next.js 开发服务器 (WSL2 优化版)..."

# 设置环境变量以优化 WSL2 性能
export WATCHPACK_POLLING=true
export CHOKIDAR_USEPOLLING=true
export FAST_REFRESH=true
export NEXT_TELEMETRY_DISABLED=1

# 加载 WSL2 配置
node wsl-config.js

# 清理之前的构建缓存
echo "🧹 清理缓存..."
rm -rf .next

# 启动开发服务器，绑定到所有网络接口
echo "🌐 启动开发服务器..."
echo "📱 本地访问: http://localhost:3000"
echo "🖥️  Windows 访问: http://$(hostname -I | awk '{print $1}'):3000"
echo ""
echo "💡 如果 HMR 仍然不工作，请尝试："
echo "   1. 在 Windows 中访问 http://localhost:3000"
echo "   2. 确保 Windows 防火墙允许端口 3000"
echo "   3. 重启 WSL2: wsl --shutdown"
echo ""

# 启动 Next.js 开发服务器
pnpm dev --hostname 0.0.0.0 