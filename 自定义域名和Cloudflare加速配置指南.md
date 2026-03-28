# 自定义域名 + Cloudflare 加速配置指南
## 国内访问优化版

---

## 📋 目录

1. [为什么需要 Cloudflare 加速](#为什么需要-cloudflare-加速)
2. [准备工作](#准备工作)
3. [步骤一：购买域名](#步骤一购买域名)
4. [步骤二：在 Vercel 添加自定义域名](#步骤二在-vercel-添加自定义域名)
5. [步骤三：配置 Cloudflare](#步骤三配置-cloudflare)
6. [步骤四：优化 Cloudflare 设置](#步骤四优化-cloudflare-设置)
7. [步骤五：验证配置](#步骤五验证配置)
8. [国内访问优化建议](#国内访问优化建议)
9. [常见问题解答](#常见问题解答)

---

## 🎯 为什么需要 Cloudflare 加速

### Vercel 国内访问问题

- ❌ **DNS 污染**: Vercel 的域名在国内经常被 DNS 污染
- ❌ **连接超时**: 直连 Vercel 服务器速度慢或不稳定
- ❌ **SSL 证书问题**: 部分地区无法验证 SSL 证书

### Cloudflare 的优势

- ✅ **全球 CDN**: 包括香港、台湾、新加坡等亚洲节点
- ✅ **智能路由**: 自动选择最优路径访问
- ✅ **免费 SSL**: 提供可靠的 HTTPS 证书
- ✅ **DNS 解析**: 稳定的 DNS 服务，避免污染
- ✅ **免费套餐**: 个人网站完全够用

---

## 🛠️ 准备工作

### 必需条件

- [ ] 已部署到 Vercel 的网站
- [ shfw.homes ] 一个自定义域名（约 60-100 元/年）
- [ 924319132@qq.com ] Cloudflare 账号（免费）
- [ 924319132@qq.com ] Vercel 账号

### 推荐域名注册商

1. **阿里云万网** (推荐国内用户)
   - 网址：https://wanwang.aliyun.com/domain
   - 优点：中文界面，支持支付宝，备案方便
   - 价格：.com 域名约 60 元/年

2. **腾讯云 DNSPod**
   - 网址：https://www.dnspod.cn/
   - 优点：国内大厂，解析稳定
   - 价格：.com 域名约 60 元/年

3. **Namecheap** (无需备案)
   - 网址：https://www.namecheap.com/
   - 优点：价格透明，隐私保护
   - 价格：.com 域名约 60 元/年

4. **Cloudflare Registrar** (推荐)
   - 网址：https://www.cloudflare.com/products/registrar/
   - 优点：成本价，免费隐私保护，自动配置
   - 价格：.com 域名约 60 元/年

---

## 📝 步骤一：购买域名

### 方案 A：在阿里云购买（推荐国内用户）

1. **访问阿里云万网**
   ```
   https://wanwang.aliyun.com/domain
   ```

2. **查询域名**
   - 输入想要的域名，如：`shanghaibinzang.com`
   - 点击查询

3. **加入购物车并购买**
   - 选择域名后缀：`.com` (推荐) 或 `.cn`
   - 购买年限：建议 1 年起
   - 完成实名认证（必需）

4. **域名备案（重要）**
   - 如果服务器在中国大陆，需要 ICP 备案
   - 备案流程：https://beian.aliyun.com/
   - 备案时间：约 10-20 个工作日
   - **注意**: Vercel 无法备案，建议使用 Cloudflare 加速，不备案也可以访问

### 方案 B：在 Cloudflare 购买（推荐）

1. **登录 Cloudflare**
   ```
   https://dash.cloudflare.com/sign-up
   ```

2. **注册账号**
   - 输入邮箱和密码
   - 验证邮箱

3. **购买域名**
   - 进入 Dashboard → Registrars
   - 搜索域名
   - 直接购买（成本价，无溢价）

---

## 🔗 步骤二：在 Vercel 添加自定义域名

### 1. 访问 Vercel 项目设置

```
https://vercel.com/aiyanahys-projects/funeral-websit/settings/domains
```

### 2. 添加域名

1. 点击 **"Add Domain"** 按钮
2. 输入你的域名，例如：
   - 根域名：`shanghaibinzang.com`
   - www 子域名：`www.shanghaibinzang.com`
3. 点击 **"Add"**

### 3. 配置 DNS（先不配置）

Vercel 会显示 DNS 配置要求：

```
Domain Configuration

shfw.homes
⚠️ Configuration Required
Type: A
Value: 216.198.79.1

www.shfw.homes
⚠️ Configuration Required
Type: CNAME
Value: fa5f0d1b881529a9.vercel-dns-017.com.
```

**注意**: 我们稍后会在 Cloudflare 配置，现在先记住这些值

### 4. 验证域名所有权

- Vercel 会自动验证
- 如果验证失败，稍等几分钟即可

---

## ☁️ 步骤三：配置 Cloudflare

### 1. 添加网站到 Cloudflare

1. **登录 Cloudflare**
   ```
   https://dash.cloudflare.com/sign-up/sites/add
   ```

2. **输入域名**
   - 输入你的域名：`shanghaibinzang.com`
   - 点击 **"Add site"**

3. **选择套餐**
   - 选择 **"Free"** (免费套餐)
   - 点击 **"Continue"**

### 2. 导入 DNS 记录

Cloudflare 会自动扫描 DNS 记录，但我们手动配置更准确

**删除所有自动扫描的记录**，然后手动添加：

#### 添加 A 记录（根域名）

| 字段 | 值 |
|------|-----|
| Type | `A` |
| Name | `@` |
| Content | `76.76.21.21` |
| Proxy status | 🟠 Proxied (橙色云朵) |
| TTL | Auto |

点击 **"Save"**

#### 添加 CNAME 记录（www 子域名）

| 字段 | 值 |
|------|-----|
| Type | `CNAME` |
| Name | `www` |
| Target | `cname.vercel-dns.com` |
| Proxy status | 🟠 Proxied (橙色云朵) |
| TTL | Auto |

点击 **"Save"**

### 3. 修改域名服务器（关键步骤）

1. **获取 Cloudflare 域名服务器**
   - 在 Cloudflare Dashboard 查看
   - 格式类似：
     ```
     ns1.cloudflare.com
     ns2.cloudflare.com
     ```

2. **在域名注册商修改 DNS**

   **如果在阿里云**:
   - 登录阿里云控制台
   - 进入：域名控制台 → 域名列表
   - 点击域名 → DNS 修改
   - 选择 **"使用其他 DNS"**
   - 输入 Cloudflare 的域名服务器
   - 保存

   **如果在腾讯云**:
   - 登录腾讯云控制台
   - 进入：域名服务 → DNS 修改
   - 修改为 Cloudflare 的域名服务器
   - 保存

   **如果在 Cloudflare 购买**:
   - 自动配置，无需修改

3. **等待 DNS 生效**
   - 通常需要 5-30 分钟
   - 最长可能需要 48 小时
   - Cloudflare 会发送邮件通知

---

## ⚡ 步骤四：优化 Cloudflare 设置

### 1. SSL/TLS 设置

进入：**SSL/TLS** → **Overview**

- **加密模式**: 选择 **"Full"** 或 **"Full (strict)"**
  - Vercel 提供 SSL 证书，所以选 Full

进入：**SSL/TLS** → **Edge Certificates**

- ✅ 开启 **"Always Use HTTPS"**
- ✅ 开启 **"Minimum TLS Version"** → 选择 `1.2`
- ✅ 开启 **"Opportunistic Encryption"**
- ✅ 开启 **"TLS 1.3"**

### 2. 速度优化

进入：**Speed** → **Optimization**

#### Content Optimization
- ✅ **Auto Minify**: 勾选 HTML, CSS, JS
- ✅ **Brotli**: 开启
- ✅ **Rocket Loader**: 开启（加速 JS 加载）

#### Mobile
- ✅ **Mobile Redirect**: 关闭（Next.js 已处理）

### 3. 缓存配置

进入：**Caching** → **Configuration**

- **Caching Level**: 选择 **"Standard"**
- **Browser Cache TTL**: 选择 `4 hours` 或 `1 day`

进入：**Caching** → **Cache Rules**

**添加规则**:
```
If:
  Hostname equals shanghaibinzang.com
  And
  Path contains /_next/static

Then:
  Edge Cache TTL: 1 month
  Browser Cache TTL: 1 year
```

### 4. 页面规则（重要）

进入：**Rules** → **Page Rules** → **Create Page Rule**

#### 规则 1：强制 HTTPS

```
If:
  http://shanghaibinzang.com/*

Then:
  Always Use HTTPS: On
  Cache Level: Cache Everything
  Edge Cache TTL: 1 day
```

#### 规则 2：API 路径不缓存

```
If:
  shanghaibinzang.com/api/*

Then:
  Cache Level: Bypass
  Disable Apps: All
```

#### 规则 3：静态资源缓存

```
If:
  shanghaibinzang.com/_next/static/*

Then:
  Cache Level: Cache Everything
  Edge Cache TTL: 1 month
  Browser Cache TTL: 1 year
  Add Missing Headers:
    - Cache-Control: public, max-age=31536000, immutable
```

### 5. 防火墙设置

进入：**Security** → **WAF**

**添加规则**:

#### 阻止恶意请求

```
If:
  (IP Reputation Score < 30)
  Or
  (Known Bots equals Yes)

Then:
  Block
```

#### 中国地区优化（可选）

如果主要用户在中国大陆：

```
If:
  Country equals China
  And
  Threat Score is greater than 10

Then:
  Challenge (Captcha)
```

### 6. 网络设置

进入：**Network**

- ✅ **HTTP/2**: 开启
- ✅ **HTTP/3 (with QUIC)**: 开启
- ✅ **WebSockets**: 开启
- ✅ **gRPC**: 开启
- ✅ **0-RTT Connection Resumption**: 开启

### 7. 中国优化（关键）

进入：**Network** → **China Network**

- ✅ **Enable China Network**: 开启（如果有）

**注意**: Cloudflare 在中国大陆没有节点，但可以通过以下方式优化：

1. **使用 Cloudflare 香港/新加坡/日本节点**
   - 自动路由到最近的亚洲节点

2. **开启 Argo Smart Routing** (付费功能)
   - 智能选择最优路径
   - 价格：$2/月 + $0.10/GB

---

## ✅ 步骤五：验证配置

### 1. 检查 DNS 生效

在终端运行：

```bash
# 检查根域名
nslookup shanghaibinzang.com

# 检查 www 域名
nslookup www.shanghaibinzang.com

# 或使用 dig
dig shanghaibinzang.com
dig www.shanghaibinzang.com
```

**预期结果**:
```
shanghaibinzang.com    canonical name = shanghaibinzang.com.cdn.cloudflare.net
Address: 76.76.21.21

www.shanghaibinzang.com canonical name = cname.vercel-dns.com.cdn.cloudflare.net
```

### 2. 检查 SSL 证书

访问：https://www.ssllabs.com/ssltest/

输入你的域名，检查 SSL 配置

**目标评级**: A+

### 3. 检查网站访问

```bash
# 测试访问速度
curl -w "@curl-format.txt" -o /dev/null -s https://shanghaibinzang.com

# curl-format.txt 内容:
# time_namelookup:  %{time_namelookup}\n
# time_connect:     %{time_connect}\n
# time_appconnect:  %{time_appconnect}\n
# time_pretransfer: %{time_pretransfer}\n
# time_redirect:    %{time_redirect}\n
# time_starttransfer: %{time_starttransfer}\n
# ----------\n
# time_total:       %{time_total}\n
```

### 4. 从国内测试访问

使用在线工具：

1. **站长工具**
   ```
   http://tool.chinaz.com/FastTest/
   ```

2. **17CE**
   ```
   https://www.17ce.com/
   ```

3. **Boce**
   ```
   http://www.boce.com/
   ```

**测试项目**:
- 全国各省份访问速度
- DNS 解析时间
- 首次连接时间
- 页面加载时间

### 5. 检查 Vercel 状态

访问 Vercel Dashboard:
```
https://vercel.com/aiyanahys-projects/funeral-websit/settings/domains
```

**预期状态**:
- ✅ 域名显示为 **"Configured"**
- ✅ SSL 证书状态为 **"Active"**

---

## 🚀 国内访问优化建议

### 方案对比

| 方案 | 成本 | 速度 | 稳定性 | 推荐度 |
|------|------|------|--------|--------|
| Vercel 直连 | 免费 | ⭐⭐ | ⭐⭐ | ❌ |
| Vercel + Cloudflare | 免费 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅✅✅ |
| Vercel + Cloudflare + Argo | $2/月 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅✅ |
| 国内服务器 | ¥500+/月 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅✅ (需备案) |

### 免费优化方案（推荐）

#### 1. Cloudflare 基础优化

- ✅ 已配置的 CDN 加速
- ✅ SSL 加密
- ✅ 自动压缩
- ✅ 浏览器缓存

#### 2. Next.js 优化

在 `next.config.js` 中添加：

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 启用压缩
  compress: true,
  
  // 优化图片
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96],
  },
  
  // 生产环境移除 console.log
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
```

#### 3. 使用国内 CDN（可选）

如果预算充足，可以考虑：

1. **又拍云 CDN**
   - 价格：¥0.24/GB
   - 需要备案

2. **七牛云 CDN**
   - 价格：¥0.21/GB
   - 需要备案

3. **阿里云 CDN**
   - 价格：¥0.24/GB
   - 需要备案

### 付费优化方案

#### Cloudflare Pro ($20/月)

- 更快的 CDN 节点
- 更多页面规则（20 个）
- 图片优化
- 优先支持

#### Cloudflare Argo ($2/月 + $0.10/GB)

- 智能路由
- 更快的亚洲访问速度
- 实时分析

#### Cloudflare Workers (按需付费)

可以实现：
- 边缘缓存
- 请求转发
- 自定义路由

---

## ❓ 常见问题解答

### Q1: 域名备案问题

**Q**: Vercel 需要备案吗？

**A**: 
- Vercel 服务器在海外，**不需要备案**
- 但使用 Cloudflare 后，理论上仍不需要备案
- 如果主要用户在国内，建议购买国内域名注册商的域名

### Q2: DNS 不生效

**Q**: 修改 DNS 后很久不生效？

**A**:
1. 等待最多 48 小时
2. 清除本地 DNS 缓存：
   ```bash
   # macOS
   sudo dscacheutil -flushcache
   sudo killall -HUP mDNSResponder
   
   # Windows
   ipconfig /flushdns
   
   # Linux
   sudo systemd-resolve --flush-caches
   ```
3. 检查域名注册商是否正确修改
4. 使用在线工具检查：https://dnschecker.org/

### Q3: SSL 证书错误

**Q**: 访问时显示 SSL 证书错误？

**A**:
1. 检查 Cloudflare SSL 设置是否为 **Full** 或 **Full (strict)**
2. 等待证书签发（通常 5-10 分钟）
3. 清除浏览器缓存
4. 检查 Vercel 域名配置是否正确

### Q4: 国内访问仍然慢

**Q**: 配置后国内访问还是慢？

**A**:
1. 检查 Cloudflare 节点位置（应该是亚洲节点）
2. 开启 Argo Smart Routing（付费）
3. 考虑使用国内 CDN（需要备案）
4. 优化网站资源大小
5. 启用更多缓存规则

### Q5: Cloudflare 522 错误

**Q**: 出现 Error 522: Connection timed out？

**A**:
1. 检查 Vercel 部署是否正常
2. 检查 Cloudflare 防火墙设置
3. 确保 Vercel 域名配置正确
4. 暂时关闭 Cloudflare 代理（灰色云朵）测试

### Q6: 如何验证 Cloudflare 是否生效？

**Q**: 怎么知道 Cloudflare 是否在工作？

**A**:
1. 访问：https://www.cdnplanet.com/tools/cdnfinder/
2. 输入你的域名
3. 应该显示 **Cloudflare**

或者在浏览器开发者工具：
- Network 标签
- 查看响应头
- 应该有：`cf-ray: xxxxx` 和 `cf-cache-status: xxx`

### Q7: 域名被墙怎么办？

**Q**: 域名在中国大陆被墙了？

**A**:
1. 检查域名历史（是否被用于违规内容）
2. 使用新域名
3. 避免敏感内容
4. 使用 Cloudflare 的"Under Attack"模式

---

## 📊 性能监控

### 推荐工具

1. **Google PageSpeed Insights**
   ```
   https://pagespeed.web.dev/
   ```

2. **GTmetrix**
   ```
   https://gtmetrix.com/
   ```

3. **WebPageTest**
   ```
   https://www.webpagetest.org/
   ```

4. **Cloudflare Analytics**
   ```
   https://dash.cloudflare.com/analytics
   ```

### 监控指标

- **DNS 解析时间**: < 100ms
- **首次连接时间**: < 500ms
- **首字节时间 (TTFB)**: < 1s
- **完全加载时间**: < 3s
- **国内访问速度**: < 2s

---

## 🎯 完整配置检查清单

### 域名购买
- [ ] 选择合适的域名注册商
- [ ] 购买域名（推荐 .com）
- [ ] 完成实名认证

### Vercel 配置
- [ ] 在 Vercel 添加自定义域名
- [ ] 验证域名所有权
- [ ] 确认 SSL 证书状态

### Cloudflare 配置
- [ ] 添加网站到 Cloudflare
- [ ] 配置 A 记录（根域名）
- [ ] 配置 CNAME 记录（www）
- [ ] 开启代理（橙色云朵）
- [ ] 修改域名服务器
- [ ] 等待 DNS 生效

### 优化设置
- [ ] SSL/TLS 设置为 Full
- [ ] 开启 Always Use HTTPS
- [ ] 配置缓存规则
- [ ] 配置页面规则
- [ ] 开启自动压缩
- [ ] 开启 HTTP/2 和 HTTP/3

### 验证测试
- [ ] DNS 解析测试
- [ ] SSL 证书测试
- [ ] 国内访问速度测试
- [ ] 移动端测试
- [ ] 功能完整性测试

---

## 📞 技术支持

### 官方文档

- **Vercel**: https://vercel.com/docs
- **Cloudflare**: https://developers.cloudflare.com/
- **阿里云**: https://help.aliyun.com/

### 社区支持

- **Vercel GitHub**: https://github.com/vercel/vercel/discussions
- **Cloudflare Community**: https://community.cloudflare.com/
- **V2EX**: https://www.v2ex.com/

---

## 🎉 完成！

配置完成后，你的网站应该可以：

✅ 通过自定义域名访问  
✅ 享受 Cloudflare CDN 加速  
✅ 国内访问速度提升 3-5 倍  
✅ 拥有免费的 SSL 证书  
✅ 自动 HTTPS 重定向  
✅ 防御 DDoS 攻击  

**示例访问地址**:
```
https://shanghaibinzang.com
https://www.shanghaibinzang.com
```

---

**最后更新**: 2026-03-29  
**适用版本**: Vercel + Cloudflare Free
