import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: '上海殡葬一条龙服务 - 专业殡仪服务 - 24 小时电话 021-12345678',
    template: '%s | 上海殡葬服务中心',
  },
  description: '【上海殡葬服务中心】提供专业殡葬一条龙服务，包括遗体接运、殡仪服务、火化服务、安葬服务等。24 小时服务热线：021-12345678，价格透明，专业可靠。服务区域：浦东新区、黄浦区、静安区等上海全市。',
  keywords: ['上海殡葬服务', '上海殡仪馆', '殡葬一条龙', '上海火化服务', '上海墓地', '上海殡葬服务电话', '上海殡葬服务价格', '上海 24 小时殡葬服务', '浦东新区殡葬服务', '上海殡葬服务收费标准'],
  authors: [{ name: '上海殡葬服务中心' }],
  creator: '上海殡葬服务中心',
  publisher: '上海殡葬服务中心',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://shfw.homes'),
  alternates: {
    canonical: 'https://shfw.homes',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://shfw.homes',
    siteName: '上海殡葬服务中心',
    title: '上海殡葬一条龙服务 - 专业、透明、有温度',
    description: '提供上海地区专业殡葬一条龙服务，包括遗体接运、殡仪服务、火化服务、安葬服务等。24 小时服务热线，价格透明，专业可靠。',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '上海殡葬服务中心 - 专业殡葬服务',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '上海殡葬一条龙服务 - 专业、透明、有温度',
    description: '提供上海地区专业殡葬一条龙服务，24 小时服务热线，价格透明，专业可靠。',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '你的 google-site-verification 代码',
    yandex: '你的 yandex verification 代码',
    // 百度验证：添加 baidu-site-verification
    other: {
      'baidu-site-verification': ['你的百度验证代码'],
    },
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
