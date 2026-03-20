#!/bin/bash
set -e

echo "🚀 启动..."

# ==============================
# 启动或重启应用
# ==============================
if pm2 list | grep -q "app"; then
  echo "🔁 检测到已存在进程 app，正在reload..."
  pm2 reload app
else
  echo "🆕 未检测到 app，正在启动..."
  pm2 start ecosystem.config.js
fi

# ==============================
# 保存 PM2 进程列表
# ==============================
pm2 save

echo "🎉 启动完成！"
