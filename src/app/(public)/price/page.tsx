import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: '殡葬服务价格公示 - 上海殡葬服务中心',
  description: '上海殡葬服务价格公开透明，无任何隐形消费。包括遗体接运、殡仪服务、火化服务、安葬服务等各项服务收费标准。',
};

export default async function PricePage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
  });

  // 按分类分组
  const categories = Array.from(new Set(services.map((s: any) => s.category)));

  return (
    <div className="warm-gradient min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-warm-900 mb-4">
            💵 价格公示
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            明码标价，公开透明，让每一分钱都花得明白
          </p>
        </div>

        {/* 承诺提示 */}
        <div className="max-w-4xl mx-auto mb-10 bg-gradient-to-r from-softblue-50 to-blue-50 border-l-4 border-softblue-600 rounded-r-lg p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <h3 className="font-bold text-softblue-900 mb-1">价格承诺</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                所有服务价格公开透明，无任何隐形消费。具体价格可能因服务内容和个人需求有所不同，请以实际报价为准。
              </p>
            </div>
          </div>
        </div>

        {/* 价格列表 */}
        {categories.map((category: any) => (
          <div key={category} className="max-w-6xl mx-auto mb-10">
            <h2 className="text-2xl font-bold mb-6 text-warm-900 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-softblue-600 rounded-full"></span>
              {category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services
                .filter((s: any) => s.category === category)
                .map((service: any) => (
                  <div
                    key={service.id}
                    className="bg-white p-5 rounded-xl shadow-soft hover:shadow-soft-lg transition-all border border-warm-100"
                  >
                    <h3 className="text-lg font-bold mb-2 text-warm-900">
                      {service.name}
                    </h3>
                    <p className="text-text-secondary mb-4 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex justify-between items-center pt-3 border-t border-warm-100">
                      <div>
                        <span className="text-2xl font-bold text-softblue-600">
                          ¥{service.price.toString()}
                        </span>
                        {service.price === 0 && (
                          <span className="text-sm text-green-600 ml-2 font-medium">免费</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}

        {/* 温馨提示 */}
        <div className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-soft p-6">
          <h2 className="text-xl font-bold mb-5 text-warm-900 flex items-center gap-2">
            💡 温馨提示
          </h2>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-softblue-600 font-bold mt-0.5">1.</span>
              <span>以上价格为标准服务价格，具体价格可能因个别需求有所调整</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-softblue-600 font-bold mt-0.5">2.</span>
              <span>我们提供多种服务套餐，套餐价格更优惠，详情可咨询客服</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-softblue-600 font-bold mt-0.5">3.</span>
              <span>如需详细报价，请致电 24 小时服务热线或在线咨询</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-softblue-600 font-bold mt-0.5">4.</span>
              <span>所有服务均签订正式合同，保障您的合法权益</span>
            </li>
          </ul>
        </div>

        {/* 服务咨询 */}
        <div className="max-w-4xl mx-auto mt-8 bg-gradient-to-r from-softblue-600 to-softblue-500 rounded-xl shadow-soft p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-3">需要咨询服务？</h3>
          <p className="mb-4 opacity-90">
            我们的专业顾问 24 小时在线，随时为您解答疑问
          </p>
          <a
            href="tel:02112345678"
            className="inline-block bg-white text-softblue-600 px-8 py-3 rounded-lg font-bold hover:bg-softblue-50 transition shadow-lg"
          >
            📞 021-12345678
          </a>
        </div>
      </div>
    </div>
  );
}
