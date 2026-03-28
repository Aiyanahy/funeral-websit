# 🚀 GitHub 仓库创建和部署完整指南

## ❌ 错误原因

你遇到的错误:
```
致命错误：仓库 'https://github.com/Aiyanahy/funeral-website.git/' 未找到
```

**原因**: GitHub 上还没有创建这个仓库，需要先手动创建。

---

## ✅ 完整部署步骤 (按顺序执行)

### 第 1 步：本地初始化 Git

在终端运行:
```bash
cd /Users/huangyun/Desktop/AIProgram/ICS-2/funeral-website
./init-and-push.sh
```

这个脚本会:
- ✅ 初始化 Git 仓库
- ✅ 创建 .gitignore 文件
- ✅ 添加所有项目文件
- ✅ 创建首次提交
- ✅ 提示你下一步操作

---

### 第 2 步：在 GitHub 创建仓库

**方法 A: 手动创建 (推荐)**

1. 访问 https://github.com/new
2. 登录 GitHub 账号
3. 填写仓库信息:
   - **Repository name**: `funeral-website`
   - **Description**: 上海殡葬服务中心网站
   - **Public**: 公开仓库 (任何人都可以看到)
   - **Private**: 私有仓库 (只有你可以看到)
4. ⚠️ **重要**: 不要勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

**方法 B: 使用脚本自动打开**
```bash
./init-and-push.sh
```
脚本会询问是否打开 GitHub，输入 `y` 即可自动在浏览器中打开创建页面。

---

### 第 3 步：推送代码到 GitHub

仓库创建成功后，在终端运行:

```bash
# 关联远程仓库
git remote add origin https://github.com/Aiyanahy/funeral-website.git

# 修改分支名为 main
git branch -M main

# 推送到 GitHub
git push -u origin main
```

**推送成功后会看到**:
```
Enumerating objects: XX, done.
Counting objects: 100% (XX/XX), done.
Writing objects: 100% (XX/XX), done.
remote: Resolving deltas: 100% (XX/XX), done.
To https://github.com/Aiyanahy/funeral-website.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

### 第 4 步：在 Vercel 部署

1. **访问 Vercel**: https://vercel.com
2. **登录**: 使用 GitHub 账号登录
3. **创建项目**: 
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
4. **选择仓库**: 
   - 找到 `funeral-website`
   - 点击 "Import"
5. **配置项目**:
   - Framework Preset: Next.js (自动识别)
   - Root Directory: ./
   - Build Command: next build
   - Output Directory: .next
6. **点击 "Deploy"**

---

### 第 5 步：配置环境变量

部署完成后，在 Vercel 控制台:

1. 进入项目页面
2. 点击 "Settings" → "Environment Variables"
3. 添加以下环境变量:

```
DATABASE_URL=file:./dev.db
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
NEXT_PUBLIC_SITE_NAME=上海殡葬服务中心
NEXT_PUBLIC_SITE_PHONE=021-12345678
NEXT_PUBLIC_SITE_EMAIL=info@shbz.com
NEXT_PUBLIC_SITE_ADDRESS=上海市浦东新区 XX 路 XX 号
```

4. 点击 "Save"

---

### 第 6 步：重新部署

配置环境变量后需要重新部署:

1. 进入项目页面
2. 点击 "Deployments"
3. 找到最新的部署
4. 点击右侧的 "..." → "Redeploy"

或者直接推送新的 commit 触发自动部署:
```bash
git add .
git commit -m "更新配置"
git push
```

---

## 🔍 常见问题排查

### 问题 1: "仓库未找到"
**原因**: GitHub 上还没有创建仓库
**解决**: 按照第 2 步在 GitHub 创建仓库

### 问题 2: "权限被拒绝 (publickey)"
**原因**: SSH key 未配置
**解决**: 使用 HTTPS 方式而不是 SSH:
```bash
git remote add origin https://github.com/Aiyanahy/funeral-website.git
```

### 问题 3: "分支已存在"
**原因**: 远程仓库已有 main 分支
**解决**: 
```bash
git push -f origin main
```

### 问题 4: "文件太大无法推送"
**原因**: node_modules 或其他大文件
**解决**: 
```bash
git rm -r --cached node_modules
git commit -m "移除 node_modules"
git push
```

---

## 📊 完整命令参考

### 初始化
```bash
cd /Users/huangyun/Desktop/AIProgram/ICS-2/funeral-website
./init-and-push.sh
```

### 创建仓库后
```bash
git remote add origin https://github.com/Aiyanahy/funeral-website.git
git branch -M main
git push -u origin main
```

### 后续更新
```bash
git add .
git commit -m "更新说明"
git push
```

### 查看状态
```bash
git status
git remote -v
git branch
```

---

## 🎯 部署检查清单

### 部署前
- [ ] Git 仓库已初始化
- [ ] 所有文件已提交
- [ ] GitHub 仓库已创建
- [ ] 代码已推送到 GitHub

### 部署中
- [ ] Vercel 项目已创建
- [ ] 构建成功完成
- [ ] 环境变量已配置

### 部署后
- [ ] 网站可以访问
- [ ] 所有页面正常
- [ ] 数据正确显示
- [ ] HTTPS 已启用

---

## 🎉 成功标志

部署成功后，你会收到:
1. ✅ GitHub 推送成功提示
2. ✅ Vercel 部署完成邮件
3. ✅ 可访问的网站链接

例如：`https://funeral-website.vercel.app`

---

## 📞 需要帮助？

- GitHub 文档：https://docs.github.com
- Vercel 文档：https://vercel.com/docs
- 项目问题：查看部署日志

---

## 🚀 快速开始

最简单的流程:

```bash
# 1. 运行初始化脚本
./init-and-push.sh

# 2. 在浏览器中创建 GitHub 仓库 (脚本会自动打开)

# 3. 推送代码
git remote add origin https://github.com/Aiyanahy/funeral-website.git
git branch -M main
git push -u origin main

# 4. 访问 Vercel 部署
# https://vercel.com
```

完成！🎉
