import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: '上海殡葬一条龙服务 - 专业、透明、有温度',
    template: '%s | 上海殡葬服务中心',
  },
  description: '提供上海地区专业殡葬一条龙服务，包括遗体接运、殡仪服务、火化服务、安葬服务等。24 小时服务热线，价格透明，专业可靠。',
  keywords: ['上海殡葬服务', '上海殡仪馆', '殡葬一条龙', '上海火化服务', '上海墓地'],
  authors: [{ name: '上海殡葬服务中心' }],
  creator: '上海殡葬服务中心',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.example.com',
    siteName: '上海殡葬服务中心',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '上海殡葬服务中心',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
