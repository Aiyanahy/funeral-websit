import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: '殡葬知识 - 上海殡葬服务',
  description: '了解殡葬文化、礼仪知识、政策解读，帮助您更好地了解和规划殡葬事宜。',
};

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

  // 按分类分组
  const categories = Array.from(new Set(articles.map((a: any) => a.category)));

  return (
    <div className="min-h-screen bg-warm-50">
      {/* 页面头部 */}
      <section className="soft-blue-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-softblue-900 mb-4">
            殡葬知识
          </h1>
          <p className="text-xl text-softblue-700 max-w-2xl mx-auto">
            了解殡葬文化、礼仪知识、政策解读，让生命更有尊严
          </p>
        </div>
      </section>

      {/* 分类导航 */}
      <section className="py-8 bg-white border-b border-warm-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="px-6 py-2 bg-softblue-600 text-white rounded-full font-medium shadow-soft">
              全部
            </button>
            {categories.map((category: any) => (
              <button
                key={category}
                className="px-6 py-2 bg-warm-100 hover:bg-warm-200 text-warm-800 rounded-full font-medium transition shadow-soft"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 文章列表 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {articles.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-warm-900 mb-4">暂无文章</h3>
              <p className="text-text-secondary mb-8">
                我们会持续更新殡葬相关知识，敬请关注
              </p>
              <Link href="/" className="btn btn-primary">
                返回首页
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article: any) => (
                <article
                  key={article.id}
                  className="bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-soft-lg transition"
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
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">
                        📅 {new Date(article.publishedAt).toLocaleDateString('zh-CN')}
                      </span>
                      <Link
                        href={`/articles/${article.id}`}
                        className="text-softblue-600 hover:text-softblue-700 font-medium hover:underline"
                      >
                        阅读全文 →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 热门文章 */}
      <section className="py-16 warm-gradient">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-warm-900">
            热门殡葬知识
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-softblue-600">01</div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-2">
                    上海殡葬服务流程详解
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    了解上海地区殡葬服务的完整流程，包括死亡证明办理、遗体接运、火化预约、骨灰安置等环节...
                  </p>
                  <Link href="/process" className="text-softblue-600 hover:text-softblue-700 text-sm font-medium mt-2 inline-block">
                    了解详情 →
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-softblue-600">02</div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-2">
                    殡葬费用构成说明
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    详细解析殡葬服务的各项费用构成，帮助您了解收费标准，避免不必要的开支...
                  </p>
                  <Link href="/price" className="text-softblue-600 hover:text-softblue-700 text-sm font-medium mt-2 inline-block">
                    查看价格 →
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-softblue-600">03</div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-2">
                    如何选择墓地
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    从地理位置、环境风水、价格因素等多个维度，教您如何选择适合的墓地...
                  </p>
                  <Link href="/contact" className="text-softblue-600 hover:text-softblue-700 text-sm font-medium mt-2 inline-block">
                    咨询顾问 →
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-softblue-600">04</div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-2">
                    殡葬礼仪注意事项
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    介绍传统殡葬礼仪的各个环节和注意事项，帮助您体面地送别亲人...
                  </p>
                  <Link href="/services" className="text-softblue-600 hover:text-softblue-700 text-sm font-medium mt-2 inline-block">
                    了解服务 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 soft-blue-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-softblue-900 mb-4">
            需要专业咨询？
          </h2>
          <p className="text-xl text-softblue-700 mb-8 max-w-2xl mx-auto">
            我们的专业顾问团队随时为您解答殡葬相关问题，提供免费咨询服务
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:02112345678" 
              className="btn btn-primary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            >
              📞 拨打 021-12345678
            </a>
            <Link 
              href="/contact" 
              className="btn btn-secondary text-lg px-8 py-4"
            >
              在线咨询
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
