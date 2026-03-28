# 上海殡葬服务网站

基于 Next.js 14 的现代化殡葬服务网站，提供 SEO 优化、响应式设计、一站式服务展示。

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **开发语言**: TypeScript
- **样式方案**: Tailwind CSS
- **UI 组件库**: Ant Design 5
- **动画库**: Framer Motion
- **表单处理**: React Hook Form + Zod
- **ORM**: Prisma
- **数据库**: SQLite (开发) / MySQL (生产)

## 项目结构

```
funeral-website/
├── src/
│   ├── app/                    # Next.js App Router 路由
│   │   ├── (public)/          # 前台页面
│   │   │   ├── page.tsx       # 首页
│   │   │   ├── services/      # 服务列表页
│   │   │   ├── price/         # 价格公示页
│   │   │   ├── process/       # 服务流程页
│   │   │   ├── articles/      # 文章系统
│   │   │   ├── about/         # 关于我们
│   │   │   └── contact/       # 联系我们
│   │   ├── api/               # API 路由
│   │   ├── layout.tsx         # 根布局
│   │   ├── globals.css        # 全局样式
│   │   ├── sitemap.ts         # Sitemap
│   │   └── robots.ts          # Robots 协议
│   ├── components/            # React 组件
│   │   └── common/           # 公共组件
│   │       ├── Header.tsx    # 页头
│   │       └── Footer.tsx    # 页脚
│   └── lib/                   # 工具库
│       └── prisma.ts         # Prisma 客户端
├── prisma/
│   ├── schema.prisma         # 数据库模型
│   └── seed.ts               # 种子数据
├── public/                    # 静态资源
├── .env                      # 环境变量
├── .env.example              # 环境变量示例
├── next.config.js            # Next.js 配置
├── tailwind.config.ts        # Tailwind 配置
└── tsconfig.json             # TypeScript 配置
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 到 `.env`:

```bash
cp .env.example .env
```

### 3. 初始化数据库

```bash
# 生成 Prisma 客户端
npm run db:generate

# 推送数据库结构
npm run db:push

# 插入示例数据
npm run db:seed
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 可用脚本

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint

# 数据库操作
npm run db:generate    # 生成 Prisma 客户端
npm run db:push        # 推送数据库结构
npm run db:seed        # 插入示例数据
npm run db:studio      # 打开 Prisma Studio
```

## 数据库模型

### 主要数据表

- **User**: 后台管理用户
- **Service**: 服务项目
- **Appointment**: 服务预约
- **Article**: 文章/知识库
- **Setting**: 网站设置
- **Inquiry**: 留言咨询

## API 路由

### 服务相关
- `GET /api/services` - 获取服务列表
- `GET /api/services/:id` - 获取服务详情

### 文章相关
- `GET /api/articles` - 获取文章列表
- `GET /api/articles/:id` - 获取文章详情

### 预约相关
- `POST /api/appointments` - 创建预约
- `GET /api/appointments` - 获取预约列表

### 联系表单
- `POST /api/contact` - 提交联系表单

## SEO 特性

- ✅ 服务端渲染 (SSR)
- ✅ 静态站点生成 (SSG)
- ✅ 动态 sitemap
- ✅ Robots 协议
- ✅ 结构化数据
- ✅ 元标签优化
- ✅ Open Graph 标签

## 部署

### Vercel 部署 (推荐)

1. 安装 Vercel CLI:
```bash
npm i -g vercel
```

2. 部署:
```bash
vercel
```

### Docker 部署

```bash
# 构建镜像
docker build -t funeral-website .

# 运行容器
docker run -p 3000:3000 funeral-website
```

### 传统服务器部署

```bash
# 构建
npm run build

# 启动
npm run start
```

建议使用 PM2 进行进程管理:

```bash
npm i -g pm2
pm2 start npm --name "funeral-website" -- start
pm2 save
pm2 startup
```

## 环境变量

### 必需的环境变量

```env
DATABASE_URL="file:./dev.db"  # SQLite (开发)
# 或
DATABASE_URL="mysql://user:password@localhost:3306/funeral_db"  # MySQL (生产)

NEXT_PUBLIC_SITE_URL="https://www.example.com"
NEXT_PUBLIC_SITE_NAME="上海殡葬服务中心"
NEXT_PUBLIC_SITE_PHONE="021-12345678"
```

## 后台管理

后台管理系统待开发，将包含以下功能:

- 用户管理
- 服务项目管理
- 文章管理
- 预约管理
- 留言管理
- 网站设置

## 默认管理员账户

```
手机号：13800138000
密码：admin123
```

**注意**: 首次部署后请立即修改密码!

## 开发规范

### 代码风格

- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 组件使用函数式写法
- 使用 Tailwind CSS 进行样式开发

### Git 提交规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链相关
```

## 浏览器支持

- Chrome (最新)
- Firefox (最新)
- Safari (最新)
- Edge (最新)
- 移动端浏览器

## 许可证

MIT

## 联系方式

- 网站：https://www.example.com
- 邮箱：info@example.com
- 电话：021-12345678
