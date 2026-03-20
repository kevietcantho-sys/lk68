#!/bin/bash
set -e

echo "🚀 开始部署..."

# ==============================
# 检查并安装 pm2-logrotate
# ==============================
if ! pm2 ls | grep -q "pm2-logrotate"; then
  echo "🧩 检测到未安装 pm2-logrotate，正在安装..."
  pm2 install pm2-logrotate

  echo "⚙️ 配置 pm2-logrotate 为按日期切割..."
  pm2 set pm2-logrotate:dateFormat 'YYYY-MM-DD'
  pm2 set pm2-logrotate:rotateInterval '0 0 * * *'   # 每天 0 点切割
  pm2 set pm2-logrotate:retain 90                    # 保留 90 天日志
  pm2 set pm2-logrotate:compress true                # 压缩旧日志
  echo "✅ pm2-logrotate 安装并配置完成"
else
  echo "✅ pm2-logrotate 已安装，跳过"
fi

# ==============================
# 构建项目
# ==============================

if [ -f ./node_modules/.bin/nest ]; then
    chmod 755 ./node_modules/.bin/nest
fi

echo "🏗️  安装依赖..."
npm i

echo "🏗️  正在构建项目..."
npm run build

# ==============================
# 启动或重启应用
# ==============================
if pm2 list | grep -q "app"; then
  echo "🔁 检测到已存在进程 app，正在重启..."
  pm2 restart app
else
  echo "🆕 未检测到 app，正在启动..."
  pm2 start ecosystem.config.js
fi

# ==============================
# 保存 PM2 进程列表
# ==============================
pm2 save

echo "🎉 部署完成！"
