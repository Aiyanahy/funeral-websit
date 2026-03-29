import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { LocalBusinessData, ServiceData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: '上海殡葬一条龙服务 - 专业殡仪服务 - 24 小时电话 021-12345678',
  description: '【上海殡葬服务中心】提供专业殡葬一条龙服务，包括遗体接运、殡仪服务、火化服务、安葬服务等。24 小时服务热线：021-12345678，价格透明，专业可靠。服务区域：浦东新区、黄浦区、静安区等上海全市。',
  keywords: ['上海殡葬服务', '上海殡仪馆', '殡葬一条龙', '上海火化服务', '上海墓地', '上海殡葬服务电话', '上海殡葬服务价格', '上海 24 小时殡葬服务', '浦东新区殡葬服务'],
};

export default async function HomePage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    take: 6,
  });

  const articles = await prisma.article.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
    take: 3,
  });

  return (
    <>
      {/* 结构化数据 - SEO */}
      <LocalBusinessData />
      <ServiceData />
      
      <div className="bg-warm-50">
      {/* Hero Banner - 文化气息的渐变背景 */}
      <section className="relative h-[650px] warm-gradient overflow-hidden">
        {/* 装饰性背景元素 */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-softblue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-warm-200 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl">
            <div className="mb-6">
              <span className="text-6xl">🕊️</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-warm-900 leading-tight">
              礼敬生命 · 圆满人生
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-text-secondary leading-relaxed max-w-3xl">
              上海殡葬服务中心专注于高端丧礼策划、全程殡葬礼仪指导，<br className="hidden md:block" />
              以专业、温暖、可靠的服务，让生命更有尊严，让生者得到慰藉
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="bg-softblue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-softblue-700 transition shadow-soft text-lg"
              >
                💐 查看服务项目
              </Link>
              <Link
                href="/about"
                className="border-2 border-softblue-600 text-softblue-700 px-8 py-4 rounded-lg font-semibold hover:bg-softblue-50 transition text-lg"
              >
                📖 了解我们
              </Link>
              <Link
                href="/contact"
                className="bg-white text-softblue-600 px-8 py-4 rounded-lg font-semibold hover:bg-softblue-50 transition shadow-soft text-lg"
              >
                📞 联系我们
              </Link>
            </div>
            
            {/* 服务承诺 */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl mb-2">🌟</div>
                <div className="text-sm text-text-secondary">专业团队</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💎</div>
                <div className="text-sm text-text-secondary">高端品质</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">❤️</div>
                <div className="text-sm text-text-secondary">人文关怀</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">✅</div>
                <div className="text-sm text-text-secondary">价格透明</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 服务理念 - 纯白背景 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">我们的理念</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              秉承"礼敬天地 · 圆满生命"的宗旨，用心服务每一位逝者和家属
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🙏</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">尊重生命</h3>
              <p className="text-text-secondary leading-relaxed">
                每一个生命都值得被尊重，我们用心对待每一次服务，让逝者安息，让生者安心
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🕊️</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">传承文化</h3>
              <p className="text-text-secondary leading-relaxed">
                传承中华传统礼仪文化，融合现代服务理念，打造有文化内涵的丧礼仪式
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">💝</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">关爱家属</h3>
              <p className="text-text-secondary leading-relaxed">
                理解家属的悲痛，提供心理慰藉和全程指导，让告别更有温度
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 服务项目 - 温暖的米白色背景 */}
      <section className="py-16 warm-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">服务项目</h2>
            <p className="text-text-secondary text-lg">提供全方位、一站式的殡葬服务</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service: any) => (
              <div
                key={service.id}
                className="bg-white p-6 rounded-xl shadow-soft hover:shadow-soft-lg transition border border-softblue-50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-softblue-600 bg-softblue-50 px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-warm-900">{service.name}</h3>
                <p className="text-text-secondary mb-4 leading-relaxed">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-softblue-600">
                    ¥{service.price}
                  </span>
                  <Link
                    href="/services"
                    className="text-softblue-600 hover:text-softblue-700 font-medium hover:underline"
                  >
                    了解详情 →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block bg-softblue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-softblue-700 transition shadow-soft"
            >
              查看所有服务
            </Link>
          </div>
        </div>
      </section>

      {/* 服务优势 - 纯白背景 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">为什么选择我们</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              专业、可靠、有温度的服务，让告别更有尊严
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center p-6 bg-warm-50 rounded-xl">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">专业团队</h3>
              <p className="text-text-secondary text-sm">
                拥有经验丰富的礼仪师和专业服务人员，提供高标准服务
              </p>
            </div>
            <div className="text-center p-6 bg-warm-50 rounded-xl">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">价格透明</h3>
              <p className="text-text-secondary text-sm">
                所有服务明码标价，无隐形消费，让家属放心
              </p>
            </div>
            <div className="text-center p-6 bg-warm-50 rounded-xl">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">高端品质</h3>
              <p className="text-text-secondary text-sm">
                注重服务细节，提供高品质的殡葬用品和场地布置
              </p>
            </div>
            <div className="text-center p-6 bg-warm-50 rounded-xl">
              <div className="text-5xl mb-4">💕</div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">人文关怀</h3>
              <p className="text-text-secondary text-sm">
                关注家属情感需求，提供心理慰藉和后续关怀服务
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 殡葬知识 - 温暖渐变背景 */}
      <section className="py-16 soft-blue-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">殡葬文化</h2>
            <p className="text-text-secondary text-lg">了解传统礼仪，传承生命智慧</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {articles.length > 0 ? (
              articles.map((article: any) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-soft-lg transition"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm text-softblue-600 font-medium bg-softblue-50 px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-warm-900 mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-text-secondary mb-4 line-clamp-3 leading-relaxed">
                      {article.seoDescription || article.content.substring(0, 100)}...
                    </p>
                    <Link
                      href={`/articles/${article.id}`}
                      className="text-softblue-600 hover:text-softblue-700 font-medium hover:underline"
                    >
                      阅读全文 →
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-warm-900 mb-2">暂无文章</h3>
                <p className="text-text-secondary">我们会持续更新殡葬文化知识</p>
              </div>
            )}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/articles"
              className="inline-block bg-white text-softblue-600 px-8 py-3 rounded-lg font-semibold hover:bg-softblue-50 transition shadow-soft"
            >
              查看更多文章
            </Link>
          </div>
        </div>
      </section>

      {/* 服务承诺 - 纯白背景 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">我们的承诺</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-softblue-100 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto">
                ✅
              </div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">明码标价</h3>
              <p className="text-text-secondary">
                所有服务价格公开透明，签订正式合同，无任何隐形消费
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-softblue-100 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto">
                🕐
              </div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">24 小时服务</h3>
              <p className="text-text-secondary">
                全年无休，随时响应，市区内 1 小时快速上门
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-softblue-100 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto">
                🌟
              </div>
              <h3 className="text-lg font-bold text-warm-900 mb-2">满意保障</h3>
              <p className="text-text-secondary">
                专业团队提供服务，不满意可投诉，保障家属权益
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - 蓝色渐变背景 */}
      <section className="py-16 bg-gradient-to-r from-softblue-600 to-softblue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">需要帮助？</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            我们的专业顾问 24 小时在线，随时为您解答疑问，提供帮助
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:02112345678"
              className="bg-white text-softblue-600 px-8 py-4 rounded-lg font-bold hover:bg-softblue-50 transition shadow-lg text-lg inline-flex items-center gap-2"
            >
              📞 021-12345678
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition text-lg"
            >
              在线咨询
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
