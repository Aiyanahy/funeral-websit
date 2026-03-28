import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: '殡葬服务项目 - 上海殡葬服务',
  description: '提供临终关怀、遗体接运、殡仪服务、火化服务、安葬服务等全方位殡葬服务项目，价格透明，专业可靠。',
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
  });

  // 按分类分组
  const categories = Array.from(new Set(services.map((s: any) => s.category)));

  return (
    <div className="soft-blue-gradient min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-warm-900 mb-4">
            💐 服务项目
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            我们提供全方位、一站式的殡葬服务，用心呵护生命的最后一程
          </p>
        </div>
        
        {/* 分类导航 */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          <button className="px-6 py-2.5 bg-softblue-600 text-white rounded-full font-medium shadow-soft hover:bg-softblue-700 transition">
            全部服务
          </button>
          {categories.map((category: any) => (
            <button
              key={category}
              className="px-6 py-2.5 bg-white hover:bg-softblue-50 text-text-primary rounded-full font-medium transition shadow-soft border border-softblue-100"
            >
              {category}
            </button>
          ))}
        </div>

        {/* 服务列表 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service: any) => (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow-soft overflow-hidden hover:shadow-soft-lg transition-all duration-300 border border-softblue-50"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-softblue-600 bg-softblue-50 px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-warm-900">
                  {service.name}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-5 text-sm">
                  {service.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-warm-100">
                  <div>
                    <span className="text-2xl font-bold text-softblue-600">
                      ¥{service.price.toString()}
                    </span>
                    {service.price === 0 && (
                      <span className="text-sm text-green-600 ml-2">免费服务</span>
                    )}
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 bg-softblue-600 text-white rounded-lg hover:bg-softblue-700 transition font-medium shadow-soft"
                  >
                    咨询
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 温馨提示 */}
        <div className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-soft p-6 border-l-4 border-softblue-600">
          <h3 className="font-bold text-warm-900 mb-3 flex items-center gap-2">
            💡 温馨提示
          </h3>
          <ul className="space-y-2 text-text-secondary text-sm">
            <li>• 以上服务均可根据家属需求进行个性化定制</li>
            <li>• 我们提供多种服务套餐，套餐价格更优惠</li>
            <li>• 所有服务均明码标价，无任何隐形消费</li>
            <li>• 24 小时服务热线：021-12345678，随时为您解答疑问</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
