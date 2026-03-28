#!/bin/bash

echo "🚀 开始初始化上海殡葬服务网站项目..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误：未找到 Node.js，请先安装 Node.js 18+"
    exit 1
fi

echo "✅ Node.js 版本：$(node -v)"

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ 错误：未找到 npm"
    exit 1
fi

echo "✅ npm 版本：$(npm -v)"

# 复制环境变量文件
if [ ! -f .env ]; then
    echo "📝 创建环境变量文件..."
    cp .env.example .env
    echo "✅ 环境变量文件已创建"
else
    echo "✅ 环境变量文件已存在"
fi

# 安装依赖
echo "📦 安装依赖..."
npm install

# 生成 Prisma 客户端
echo "🔧 生成 Prisma 客户端..."
npm run db:generate

# 推送数据库结构
echo "💾 初始化数据库..."
npm run db:push

# 插入示例数据
echo "🌱 插入示例数据..."
npm run db:seed

echo ""
echo "✅ 项目初始化完成!"
echo ""
echo "🎉 启动开发服务器:"
echo "   npm run dev"
echo ""
echo "🌐 访问地址："
echo "   http://localhost:3000"
echo ""
echo "📝 默认管理员账户:"
echo "   手机号：13800138000"
echo "   密码：admin123"
echo ""
echo "⚠️  注意：首次部署后请立即修改密码!"
echo ""
