# 网站部署指南

## 部署前准备

### 1. 域名和备案

1. 购买域名 (推荐阿里云、腾讯云)
2. 完成 ICP 备案 (中国大陆必需)
3. 配置 DNS 解析

### 2. SSL 证书

1. 申请免费 SSL 证书 (Let's Encrypt 或云服务商提供)
2. 配置 HTTPS

## 部署方案

### 方案一：Vercel (推荐 - 最简单)

**优点**:
- 零配置部署
- 自动 HTTPS
- 全球 CDN
- 自动预览部署
- 免费额度充足

**步骤**:

1. 安装 Vercel CLI:
```bash
npm install -g vercel
```

2. 登录 Vercel:
```bash
vercel login
```

3. 部署:
```bash
cd funeral-website
vercel
```

4. 生产部署:
```bash
vercel --prod
```

**环境变量配置**:
在 Vercel 控制台添加:
- `DATABASE_URL`: MySQL 连接字符串
- `NEXT_PUBLIC_SITE_URL`: 你的域名
- `NEXT_PUBLIC_SITE_NAME`: 网站名称
- `NEXT_PUBLIC_SITE_PHONE`: 客服电话

### 方案二：阿里云/腾讯云服务器

**优点**:
- 完全控制
- 适合已有服务器
- 成本可控

**步骤**:

1. 安装 Node.js 和 PM2:
```bash
# 安装 Node.js (使用 nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# 安装 PM2
npm install -g pm2
```

2. 上传代码:
```bash
# 使用 git
git clone <your-repo>
cd funeral-website

# 或使用 scp 上传
scp -r ./project user@server:/path/to/deploy
```

3. 安装依赖:
```bash
npm install
```

4. 配置环境变量:
```bash
cp .env.example .env
# 编辑 .env 文件
```

5. 构建:
```bash
npm run build
```

6. 使用 PM2 启动:
```bash
pm2 start npm --name "funeral-website" -- start
pm2 save
pm2 startup
```

7. 配置 Nginx:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

8. 配置 SSL (使用 Let's Encrypt):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 方案三：Docker 部署

**优点**:
- 环境一致
- 易于迁移
- 便于 CI/CD

**步骤**:

1. 创建 Dockerfile:
```dockerfile
FROM node:18-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

2. 构建镜像:
```bash
docker build -t funeral-website .
```

3. 运行容器:
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="your-mysql-url" \
  -e NEXT_PUBLIC_SITE_URL="https://your-domain.com" \
  funeral-website
```

4. 使用 Docker Compose:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=mysql://user:password@db:3306/funeral_db
      - NEXT_PUBLIC_SITE_URL=https://your-domain.com
    depends_on:
      - db
  
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: funeral_db
      MYSQL_USER: user
      MYSQL_PASSWORD: password
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```

## 数据库配置

### MySQL 配置

1. 创建数据库:
```sql
CREATE DATABASE funeral_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. 创建用户:
```sql
CREATE USER 'funeral_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON funeral_db.* TO 'funeral_user'@'localhost';
FLUSH PRIVILEGES;
```

3. 更新环境变量:
```env
DATABASE_URL="mysql://funeral_user:strong_password@localhost:3306/funeral_db"
```

4. 推送数据库结构:
```bash
npx prisma db push
```

5. 插入初始数据:
```bash
npm run db:seed
```

## 性能优化

### 1. CDN 配置

使用云服务商的 CDN 加速静态资源:

- 阿里云 CDN
- 腾讯云 CDN
- Cloudflare (海外)

### 2. 图片优化

- 使用 WebP 格式
- 配置图片 CDN
- 启用懒加载

### 3. 缓存策略

- 启用 Next.js 增量静态再生成 (ISR)
- 配置浏览器缓存
- 使用 Redis 缓存 API 响应

## 监控和日志

### 1. 应用监控

- 使用 Sentry 进行错误追踪
- 使用 Google Analytics 进行流量分析
- 使用 Uptime Robot 监控网站可用性

### 2. 日志管理

```bash
# PM2 日志
pm2 logs funeral-website

# 查看系统日志
journalctl -u pm2
```

## 备份策略

### 1. 数据库备份

```bash
# MySQL 备份
mysqldump -u user -p funeral_db > backup_$(date +%Y%m%d).sql

# 定时备份 (crontab)
0 2 * * * mysqldump -u user -p password funeral_db > /backup/funeral_$(date +\%Y\%m\%d).sql
```

### 2. 代码备份

- 使用 Git 进行版本控制
- 定期推送到远程仓库
- 配置自动备份

## 安全建议

1. **定期更新依赖**:
```bash
npm audit
npm update
```

2. **配置防火墙**:
```bash
# 只开放必要端口
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

3. **启用 HTTPS**:
- 强制 HTTPS 重定向
- 使用 HSTS

4. **数据库安全**:
- 使用强密码
- 限制远程访问
- 定期更新密码

## 故障排查

### 常见问题

1. **端口被占用**:
```bash
lsof -i :3000
kill -9 <PID>
```

2. **内存不足**:
```bash
# 增加 swap
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

3. **数据库连接失败**:
- 检查数据库服务状态
- 验证连接字符串
- 检查防火墙设置

## 维护计划

### 日常维护

- 每日检查网站可用性
- 每周查看错误日志
- 每月更新依赖
- 每季度备份数据库

### 定期检查

- SEO 排名监控
- 网站性能测试
- 安全漏洞扫描
- 用户体验优化

## 联系支持

如遇到部署问题，请联系技术支持团队。
