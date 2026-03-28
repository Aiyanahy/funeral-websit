'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuOutlined, CloseOutlined, PhoneOutlined } from '@ant-design/icons';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: '首页' },
    { path: '/services', label: '服务项目' },
    { path: '/process', label: '服务流程' },
    { path: '/price', label: '价格公示' },
    { path: '/articles', label: '殡葬知识' },
    { path: '/about', label: '关于我们' },
    { path: '/contact', label: '联系我们' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="bg-white shadow-soft sticky top-0 z-50">
      {/* 顶部提示栏 */}
      <div className="bg-gradient-to-r from-softblue-600 to-softblue-500 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <span>🕊️</span>
            <span>24 小时专业殡葬服务，市区内 1 小时上门</span>
          </div>
          <a href="tel:02112345678" className="hidden md:flex items-center gap-2 hover:text-softblue-100 transition">
            <PhoneOutlined />
            <span className="font-semibold">021-12345678</span>
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="text-4xl group-hover:scale-110 transition-transform">
              🕊️
            </div>
            <div>
              <div className="text-2xl font-bold text-warm-900 leading-tight">
                上海殡葬服务中心
              </div>
              <div className="text-xs text-text-muted -mt-1">
                专业 · 温暖 · 可靠
              </div>
            </div>
          </Link>

          {/* 桌面导航 */}
          <nav className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 rounded-lg transition font-medium ${
                  isActive(item.path)
                    ? 'bg-softblue-600 text-white shadow-soft'
                    : 'text-warm-900 hover:bg-softblue-50 hover:text-softblue-700'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* 联系电话 */}
          <div className="hidden md:block text-right">
            <div className="text-xs text-text-muted mb-1">24 小时服务热线</div>
            <a
              href="tel:02112345678"
              className="text-xl font-bold text-softblue-600 hover:text-softblue-700 transition flex items-center gap-2 justify-end"
            >
              <PhoneOutlined className="text-lg" />
              021-12345678
            </a>
          </div>

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden text-2xl text-softblue-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="切换菜单"
          >
            {mobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
          </button>
        </div>

        {/* 移动端菜单 */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-warm-200">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-4 py-3 rounded-lg transition font-medium ${
                    isActive(item.path)
                      ? 'bg-softblue-600 text-white'
                      : 'text-warm-900 hover:bg-softblue-50 hover:text-softblue-700'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-warm-200 mt-2 pt-2">
                <a
                  href="tel:02112345678"
                  className="flex items-center gap-2 px-4 py-3 text-softblue-600 font-bold bg-softblue-50 rounded-lg"
                >
                  <PhoneOutlined />
                  📞 021-12345678
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
