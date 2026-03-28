import crypto from 'crypto';

/**
 * 清理 HTML 防止 XSS 攻击
 */
export function sanitizeHTML(input: string): string {
  if (!input) return '';
  
  const escapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;',
    '`': '&#x60;',
    '=': '&#x3D;',
  };

  return input.replace(/[&<>"'`=/]/g, (char) => escapeMap[char]);
}

/**
 * 清理用户输入
 */
export function sanitizeInput(input: string): string {
  if (!input) return '';
  
  return input
    .replace(/[<>]/g, '') // 移除 <> 防止 XSS
    .replace(/javascript:/gi, '') // 移除 javascript: 协议
    .replace(/vbscript:/gi, '') // 移除 vbscript: 协议
    .replace(/on\w+=/gi, '') // 移除 on 开头的事件处理器
    .replace(/data:/gi, '') // 移除 data: 协议
    .trim();
}

/**
 * 验证文件名是否安全
 */
export function isSafeFilename(filename: string): boolean {
  const safePattern = /^[a-zA-Z0-9_\-.]+\.[a-zA-Z0-9]+$/;
  const dangerousExtensions = [
    'php', 'asp', 'aspx', 'jsp', 'cgi', 'pl', 'py', 'sh', 
    'exe', 'bat', 'pif', 'cmd', 'com', 'scr', 'vbs', 'wsf'
  ];
  
  const ext = filename.split('.').pop()?.toLowerCase();
  
  return safePattern.test(filename) && !!ext && !dangerousExtensions.includes(ext);
}

/**
 * 获取客户端真实 IP
 */
export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIP) {
    return realIP;
  }
  
  return 'unknown';
}

/**
 * 生成安全的随机令牌
 */
export function generateSecureToken(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * 验证密码强度
 */
export function validatePassword(password: string): { valid: boolean; message: string } {
  if (password.length < 8) {
    return { valid: false, message: '密码长度至少 8 位' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: '密码必须包含大写字母' };
  }
  
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: '密码必须包含小写字母' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: '密码必须包含数字' };
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { valid: false, message: '密码必须包含特殊字符' };
  }
  
  return { valid: true, message: '密码强度符合要求' };
}

/**
 * 防抖函数 (防止重复提交)
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * 限流器 (内存版本，生产环境建议使用 Redis)
 */
class RateLimiter {
  private requests: Map<string, { count: number; resetTime: number }>;

  constructor() {
    this.requests = new Map();
  }

  /**
   * 检查请求是否超过限制
   * @param identifier 标识符 (通常是 IP 地址)
   * @param maxRequests 最大请求次数
   * @param windowMs 时间窗口 (毫秒)
   * @returns 是否允许请求
   */
  checkLimit(identifier: string, maxRequests: number = 100, windowMs: number = 60000): boolean {
    const now = Date.now();
    const record = this.requests.get(identifier);

    if (!record) {
      this.requests.set(identifier, { count: 1, resetTime: now + windowMs });
      return true;
    }

    if (now > record.resetTime) {
      this.requests.set(identifier, { count: 1, resetTime: now + windowMs });
      return true;
    }

    if (record.count >= maxRequests) {
      return false;
    }

    record.count++;
    return true;
  }

  /**
   * 清理过期的记录 (建议定期调用)
   */
  cleanup() {
    const now = Date.now();
    const keysToDelete: string[] = [];
    
    this.requests.forEach((value, key) => {
      if (now > value.resetTime) {
        keysToDelete.push(key);
      }
    });
    
    keysToDelete.forEach(key => this.requests.delete(key));
  }
}

// 导出单例
export const rateLimiter = new RateLimiter();

/**
 * 验证邮箱格式
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 验证手机号格式 (中国大陆)
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

/**
 * 验证 URL 是否安全
 */
export function isValidURL(url: string): boolean {
  try {
    const parsed = new URL(url);
    // 只允许 http 和 https 协议
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * 防止开放重定向漏洞
 */
export function sanitizeRedirectUrl(url: string, allowedHosts: string[]): string {
  if (!url) return '/';
  
  try {
    const parsed = new URL(url, 'http://example.com');
    
    // 如果是相对路径，直接返回
    if (!parsed.hostname) {
      return url;
    }
    
    // 检查是否在允许的域名列表中
    if (allowedHosts.includes(parsed.hostname)) {
      return url;
    }
    
    // 不在允许列表中，重定向到首页
    return '/';
  } catch {
    return '/';
  }
}

/**
 * 安全地 JSON 解析
 */
export function safeJSONParse<T>(data: string, defaultValue: T): T {
  try {
    return JSON.parse(data) as T;
  } catch {
    return defaultValue;
  }
}

/**
 * 生成哈希 (用于密码等敏感数据)
 */
export async function hashPassword(password: string): Promise<string> {
  const hash = crypto.createHash('sha256');
  hash.update(password);
  return hash.digest('hex');
}

/**
 * 验证哈希
 */
export async function verifyHash(password: string, hash: string): Promise<boolean> {
  const expectedHash = await hashPassword(password);
  return crypto.timingSafeEqual(
    Buffer.from(expectedHash),
    Buffer.from(hash)
  );
}
