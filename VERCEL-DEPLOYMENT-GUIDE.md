# Vercel 部署指南 - 上海殡葬服务中心网站

## 快速部署步骤

由于当前环境限制，请按照以下步骤手动完成 Vercel 部署:

### 方法一：使用 Vercel 官网 (推荐 - 最简单)

#### 1. 访问 Vercel 官网
打开浏览器访问：https://vercel.com

#### 2. 注册/登录账号
- 点击 "Sign Up" 或 "Login"
- 推荐使用 GitHub 账号登录 (最方便)
- 也可以使用 Google、GitLab 或邮箱注册

#### 3. 导入项目
- 登录后点击 "Add New Project"
- 选择 "Import Git Repository"
- 选择你的 GitHub 仓库 (如果是本地项目，需要先推送到 GitHub)

**如果是本地项目，先推送到 GitHub:**
```bash
cd /Users/huangyun/Desktop/AIProgram/ICS-2/funeral-website

# 初始化 git (如果还没有)
git init
git add .
git commit -m "Initial commit"

# 在 GitHub 创建新仓库，然后关联
git remote add origin https://github.com/你的用户名/funeral-website.git
git push -u origin main
```

#### 4. 配置项目
在 Vercel 的项目导入页面:
- **Framework Preset**: 选择 `Next.js`
- **Root Directory**: 保持默认 `./`
- **Build Command**: 保持默认 `next build`
- **Output Directory**: 保持默认 `.next`

#### 5. 配置环境变量
点击 "Environment Variables" 添加以下变量:

```
DATABASE_URL=file:./dev.db
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=上海殡葬服务中心
NEXT_PUBLIC_SITE_PHONE=021-12345678
```

**注意**: 
- 如果使用 SQLite (开发环境),使用上面的 `DATABASE_URL`
- 如果使用 MySQL (生产环境),需要修改为 MySQL 连接字符串:
  ```
  DATABASE_URL=mysql://user:password@host:3306/database_name
  ```

#### 6. 开始部署
- 点击 "Deploy" 按钮
- 等待构建完成 (约 2-5 分钟)
- 部署成功后会显示预览链接

#### 7. 绑定自定义域名 (可选)
- 在项目设置中点击 "Domains"
- 添加你的域名
- 按照提示配置 DNS

---

### 方法二：使用 Vercel CLI (需要本地权限)

如果你想在本地使用 CLI 部署，需要先解决权限问题:

#### 1. 修复权限 (macOS)
```bash
# 创建 Vercel 配置目录
mkdir -p ~/Library/Application\ Support/com.vercel.cli
chmod -R 755 ~/Library/Application\ Support/com.vercel.cli
```

#### 2. 登录 Vercel
```bash
cd /Users/huangyun/Desktop/AIProgram/ICS-2/funeral-website
vercel login
```

会弹出浏览器窗口，在浏览器中完成登录。

#### 3. 初始化项目
```bash
vercel
```

首次运行会提示:
- **Set up and deploy?** → Yes
- **Which scope?** → 选择你的账号
- **Link to existing project?** → No
- **What's your project's name?** → funeral-website
- **In which directory is your code located?** → ./
- **Want to override the settings?** → No

#### 4. 部署到预览环境
```bash
vercel
```

#### 5. 部署到生产环境
```bash
vercel --prod
```

---

## 环境变量配置说明

### 必需的环境变量

在 Vercel 项目设置中添加以下环境变量:

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `DATABASE_URL` | 数据库连接字符串 | `file:./dev.db` (SQLite) 或 `mysql://user:pass@host:3306/db` (MySQL) |
| `NEXT_PUBLIC_SITE_URL` | 网站 URL | `https://your-app.vercel.app` |
| `NEXT_PUBLIC_SITE_NAME` | 网站名称 | `上海殡葬服务中心` |
| `NEXT_PUBLIC_SITE_PHONE` | 客服电话 | `021-12345678` |

### 可选的环境变量

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `NEXT_PUBLIC_SITE_EMAIL` | 客服邮箱 | `info@shbz.com` |
| `NEXT_PUBLIC_SITE_ADDRESS` | 地址 | `上海市浦东新区 XX 路 XX 号` |

---

## 数据库迁移

### 使用 SQLite (简单 - 适合演示)
Vercel 会自动处理 SQLite 数据库文件。

### 使用 MySQL (推荐 - 适合生产)

1. **创建 MySQL 数据库**
   - 在云服务商 (阿里云、腾讯云等) 创建 MySQL 实例
   - 或使用 Vercel 市场中的数据库服务 (如 PlanetScale、Neon)

2. **获取连接字符串**
   ```
   mysql://username:password@host:port/database_name
   ```

3. **在 Vercel 配置环境变量**
   ```
   DATABASE_URL=mysql://username:password@host:port/database_name
   ```

4. **运行数据库迁移**
   在 Vercel 中配置部署后的迁移脚本，或手动运行:
   ```bash
   npx prisma migrate deploy
   ```

---

## 部署后检查清单

- [ ] 网站可以正常访问
- [ ] 所有页面加载正常
- [ ] 服务项目数据正确显示
- [ ] 文章列表数据正确显示
- [ ] 联系方式正确
- [ ] SEO 元数据正确
- [ ] 移动端响应式正常
- [ ] HTTPS 已启用
- [ ] 自定义域名已配置 (如使用)

---

## 常见问题

### Q1: 部署失败，显示数据库错误
**解决方案**: 
- 检查 `DATABASE_URL` 环境变量是否正确配置
- 如果使用 MySQL，确保数据库已创建且连接信息正确
- 如果使用 SQLite，确保有写入权限

### Q2: 页面显示空白或错误
**解决方案**:
- 查看 Vercel 部署日志 (Deployments → 查看最新部署 → Functions)
- 检查是否有编译错误
- 确认所有环境变量已配置

### Q3: 图片无法显示
**解决方案**:
- 检查图片路径是否正确
- 确保图片在 `public` 目录下
- 使用绝对路径引用图片

### Q4: 如何更新部署
**解决方案**:
- 推送到 Git 仓库后，Vercel 会自动重新部署
- 或使用 CLI: `vercel --prod`

---

## 性能优化建议

### 1. 启用自动优化
Vercel 会自动优化 Next.js 应用，无需额外配置。

### 2. 配置缓存
在 `next.config.js` 中配置缓存策略:
```javascript
module.exports = {
  headers: async () => [
    {
      source: '/images/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
}
```

### 3. 使用 Vercel Analytics
在 Vercel 项目设置中启用 Analytics 监控网站性能。

---

## 费用说明

### Vercel 免费计划 (Hobby)
- ✅ 无限次个人项目部署
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 每月 100GB 带宽
- ✅ 适合个人项目和演示

### Vercel 专业计划 (Pro) - $20/月
- ✅ 所有 Hobby 功能
- ✅ 更多带宽 (每月 1TB)
- ✅ 团队协作
- ✅ 分析功能
- ✅ 优先支持

**对于本项目，免费计划完全够用!**

---

## 下一步

部署完成后:
1. 测试所有功能
2. 配置自定义域名 (可选)
3. 提交搜索引擎 (Google Search Console、百度站长平台)
4. 设置网站分析 (Google Analytics 或 Vercel Analytics)
5. 定期备份数据库

---

## 技术支持

如有问题，可以:
- 查看 Vercel 文档：https://vercel.com/docs
- 查看 Next.js 文档：https://nextjs.org/docs
- 联系 Vercel 支持团队
