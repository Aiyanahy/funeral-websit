import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-50">
      <div className="text-center px-4">
        <div className="text-9xl mb-4">🕊️</div>
        <h1 className="text-6xl font-bold text-softblue-900 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-warm-800 mb-4">页面未找到</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          抱歉，您访问的页面不存在或已被移除。请返回首页或联系我们的客服。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn btn-primary text-lg px-8 py-4">
            返回首页
          </Link>
          <Link href="/contact" className="btn btn-secondary text-lg px-8 py-4">
            联系我们
          </Link>
        </div>
        <div className="mt-12 text-gray-500">
          <p>需要帮助？请拨打 24 小时服务热线</p>
          <a href="tel:02112345678" className="text-3xl font-bold text-softblue-600 block mt-2">
            📞 021-12345678
          </a>
        </div>
      </div>
    </div>
  );
}
