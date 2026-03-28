#!/bin/bash

# Git 仓库初始化和推送脚本 (自动检测远程仓库)
# 使用方法：./init-and-push.sh

echo "🚀 初始化 Git 仓库并推送到 GitHub..."
echo ""

# 检查是否已存在 .git 目录
if [ -d ".git" ]; then
    echo "⚠️  Git 仓库已存在"
    echo "是否要删除并重新初始化？(y/n)"
    read answer
    if [ "$answer" != "y" ]; then
        echo "❌ 已取消"
        exit 1
    fi
    rm -rf .git
    echo "✅ 已删除旧的 Git 仓库"
fi

echo ""
echo "📦 初始化新的 Git 仓库..."
git init

echo ""
echo "📝 创建 .gitignore 文件..."
cat > .gitignore << 'EOF'
# Dependencies
node_modules
.pnp
.pnp.js

# Testing
coverage

# Production
build
dist
.next

# Misc
.DS_Store
.cache
*.log

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode
.idea
*.swp
*.swo
*~

# Vercel
.vercel

# Prisma
prisma/migrations

# Database (SQLite)
*.db
*.db-journal
EOF

echo "✅ .gitignore 已创建"

echo ""
echo "📦 添加所有文件到 Git..."
git add .

echo ""
echo "💾 创建首次提交..."
git commit -m "Initial commit: 上海殡葬服务中心网站

- Next.js 14 + TypeScript
- Tailwind CSS 样式
- Prisma ORM + SQLite
- 响应式设计
- SEO 优化
- 包含首页、服务项目、服务流程、价格公示、殡葬知识、关于我们页面"

echo ""
echo "✅ Git 仓库初始化完成!"
echo ""
echo "📝 下一步操作:"
echo ""
echo "  1️⃣  在 GitHub 创建新仓库:"
echo "     访问：https://github.com/new"
echo "     仓库名称：funeral-website"
echo "     (不要勾选 Initialize with README)"
echo ""
echo "  2️⃣  创建完成后，运行以下命令:"
echo "     git remote add origin https://github.com/Aiyanahy/funeral-website.git"
echo "     git branch -M main"
echo "     git push -u origin main"
echo ""
echo "  3️⃣  然后访问 Vercel 进行部署:"
echo "     https://vercel.com"
echo ""

# 询问是否立即创建远程仓库
echo "💡 提示：你也可以现在就在浏览器中打开 GitHub 创建仓库"
echo ""
echo "是否要在浏览器中打开 GitHub 创建仓库页面？(y/n)"
read open_github
if [ "$open_github" = "y" ]; then
    echo "🌐 正在打开 GitHub..."
    open https://github.com/new
    echo "✅ 已在浏览器中打开 GitHub 创建页面"
    echo ""
    echo "创建完成后，在终端运行:"
    echo "  git remote add origin https://github.com/Aiyanahy/funeral-website.git"
    echo "  git branch -M main"
    echo "  git push -u origin main"
fi
