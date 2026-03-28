import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-warm-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* 公司信息 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🕊️</span>
              <h3 className="text-xl font-bold">上海殡葬服务中心</h3>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              礼敬生命 · 圆满人生
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              专注于高端丧礼策划、全程殡葬礼仪指导，以专业、温暖、可靠的服务，让生命更有尊严，让生者得到慰藉
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="font-semibold mb-4 text-lg flex items-center gap-2">
              <span>📍</span>
              快速链接
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 首页
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 服务项目
                </Link>
              </li>
              <li>
                <Link href="/process" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 服务流程
                </Link>
              </li>
              <li>
                <Link href="/price" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 价格公示
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 殡葬知识
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white hover:translate-x-1 transition inline-block">
                  → 关于我们
                </Link>
              </li>
            </ul>
          </div>

          {/* 服务项目 */}
          <div>
            <h4 className="font-semibold mb-4 text-lg flex items-center gap-2">
              <span>💐</span>
              服务项目
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                临终关怀
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                遗体接运
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                殡仪服务
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                火化服务
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                安葬服务
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                墓地咨询
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                手续代办
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">•</span>
                悲伤辅导
              </li>
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h4 className="font-semibold mb-4 text-lg flex items-center gap-2">
              <span>📞</span>
              联系方式
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-softblue-400 mt-1">📍</span>
                <span>上海市浦东新区 XX 路 XX 号</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">📞</span>
                <a href="tel:02112345678" className="hover:text-white transition">
                  021-12345678
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">📧</span>
                <a href="mailto:info@shbz.com" className="hover:text-white transition">
                  info@shbz.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-softblue-400">🕐</span>
                <span>24 小时服务，全年无休</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>© 2024 上海殡葬服务中心 版权所有</p>
              <p className="mt-1">
                <a href="/privacy" className="hover:text-white transition">隐私政策</a>
                {' | '}
                <a href="/terms" className="hover:text-white transition">服务条款</a>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-gray-400 text-sm">
                让生命更有尊严 · 让生者得到慰藉
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
