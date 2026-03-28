# 快速启动指南

## 5 分钟快速开始

### 方法一：使用初始化脚本 (推荐)

**macOS/Linux:**
```bash
cd funeral-website
./init.sh
```

**Windows:**
```bash
cd funeral-website
init.bat
```

### 方法二：手动安装

```bash
# 1. 进入项目目录
cd funeral-website

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env

# 4. 初始化数据库
npm run db:generate
npm run db:push
npm run db:seed

# 5. 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 可用命令

```bash
# 开发
npm run dev          # 启动开发服务器

# 构建
npm run build        # 构建生产版本
npm run start        # 启动生产服务器

# 数据库
npm run db:generate  # 生成 Prisma 客户端
npm run db:push      # 推送数据库结构
npm run db:seed      # 插入示例数据
npm run db:studio    # 打开 Prisma Studio

# 代码质量
npm run lint         # 运行 ESLint
```

## 默认账户

管理员账户:
- 手机号：13800138000
- 密码：admin123

**注意**: 首次部署后请立即修改密码!

## 项目结构概览

```
funeral-website/
├── src/
│   ├── app/              # 页面路由
│   ├── components/       # React 组件
│   └── lib/              # 工具库
├── prisma/
│   ├── schema.prisma     # 数据库模型
│   └── seed.ts           # 种子数据
├── .env                  # 环境变量
└── package.json          # 项目配置
```

## 页面列表

- 首页：`/`
- 服务列表：`/services`
- 价格公示：`/price`
- 服务流程：`/process`
- 文章列表：`/articles`
- 关于我们：`/about`
- 联系我们：`/contact`

## API 端点

- 服务列表：`GET /api/services`
- 文章列表：`GET /api/articles`
- 创建预约：`POST /api/appointments`
- 联系表单：`POST /api/contact`

## 下一步

1. ✅ 启动开发服务器
2. ✅ 访问各个页面查看效果
3. 📝 修改 `.env` 中的配置
4. 🎨 根据需要调整样式和内容
5. 📊 添加实际的服务项目和文章
6. 🚀 部署到生产环境

## 需要帮助？

- 查看 `README.md` 获取完整说明
- 查看 `DEPLOYMENT.md` 获取部署指南
- 查看 `PROJECT_SUMMARY.md` 获取项目总结

## 常见问题

### Q: 数据库初始化失败？
A: 确保已安装依赖并运行 `npm run db:generate`

### Q: 端口 3000 被占用？
A: 修改 `.env` 中的端口或关闭占用程序

### Q: Prisma 引擎下载失败？
A: 可能是网络问题，尝试使用代理或稍后重试

### Q: 如何修改网站标题和电话？
A: 修改 `.env` 文件中的环境变量，然后重启服务器
