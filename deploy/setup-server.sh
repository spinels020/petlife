#!/bin/bash
# ==========================================
# PetLife 服务器一键安装脚本
# 适用：Ubuntu 22.04 / CentOS 7.9
# 用法：bash setup-server.sh
# ==========================================
set -e

echo "🐾 开始安装 PetLife 运行环境..."

# ---------- 1. 安装 Node.js 20 ----------
echo "📦 安装 Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证
node -v
npm -v

# ---------- 2. 安装 PM2（进程守护） ----------
echo "📦 安装 PM2..."
sudo npm install -g pm2
pm2 startup

# ---------- 3. 安装 Nginx ----------
echo "📦 安装 Nginx..."
sudo apt-get install -y nginx

# ---------- 4. 创建项目目录 ----------
echo "📁 创建项目目录..."
mkdir -p /home/ubuntu/petlife/logs

# ---------- 5. 配置防火墙 ----------
echo "🔒 配置防火墙..."
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw --force enable

echo "✅ 安装完成！"
echo ""
echo "接下来需要手动操作："
echo "1. 把项目代码上传到 /home/ubuntu/petlife"
echo "2. 创建 .env.production 配置文件"
echo "3. 把 deploy/nginx.conf 复制到 /etc/nginx/sites-available/petlife"
echo "4. 安装 SSL 证书"
echo "5. 运行: npm install && npm run build"
echo "6. 运行: pm2 start deploy/ecosystem.config.js"
