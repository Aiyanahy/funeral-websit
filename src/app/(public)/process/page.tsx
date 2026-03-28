import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '殡葬服务流程 - 上海殡葬服务',
  description: '了解上海殡葬服务流程，从电话咨询到服务完成，我们提供专业、透明、有温度的一站式殡葬服务。',
};

export default function ProcessPage() {
  return (
    <div className="min-h-screen bg-warm-50">
      {/* 页面头部 */}
      <section className="soft-blue-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-softblue-900 mb-4">
            服务流程
          </h1>
          <p className="text-xl text-softblue-700 max-w-2xl mx-auto">
            简单、透明、专业的服务流程，让您省心省力
          </p>
        </div>
      </section>

      {/* 服务流程步骤 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* 步骤 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-softblue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-soft">
                  1
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-warm-900 mb-3">
                  📞 电话咨询
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  拨打 24 小时服务热线 <a href="tel:02112345678" className="text-softblue-600 font-semibold">021-12345678</a>，我们的专业顾问会详细询问基本情况，包括逝者姓名、年龄、去世时间、所在地点等信息，并初步介绍服务内容和价格。
                </p>
                <div className="bg-softblue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-softblue-900 mb-2">服务时间：</h3>
                  <p className="text-text-secondary">全年无休 24 小时服务，市区内 1 小时响应</p>
                </div>
              </div>
            </div>

            {/* 连接线 */}
            <div className="hidden md:block w-1 h-16 bg-softblue-200 mx-auto my-8"></div>

            {/* 步骤 2 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-softblue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-soft">
                  2
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-warm-900 mb-3">
                  🚐 上门接洽
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  专业礼仪师携带服务资料、价目表、合同文本等，在约定时间内上门（医院、家中或殡仪馆），详细介绍服务项目、流程、价格，并根据家属需求和经济状况，提供多个服务方案供选择。
                </p>
                <div className="bg-softblue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-softblue-900 mb-2">服务承诺：</h3>
                  <ul className="text-text-secondary space-y-1">
                    <li>• 市区内 1 小时到达</li>
                    <li>• 专业人员统一着装、持证上岗</li>
                    <li>• 携带完整服务资料和价目表</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 连接线 */}
            <div className="hidden md:block w-1 h-16 bg-softblue-200 mx-auto my-8"></div>

            {/* 步骤 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-softblue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-soft">
                  3
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-warm-900 mb-3">
                  📋 方案确认
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  在家属充分了解服务内容和价格后，确认最终服务方案，签订正式服务合同。合同会详细列明所有服务项目、规格、价格、服务时间、服务人员等信息，确保公开透明，绝无隐形消费。
                </p>
                <div className="bg-softblue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-softblue-900 mb-2">合同内容：</h3>
                  <ul className="text-text-secondary space-y-1">
                    <li>• 详细服务项目清单</li>
                    <li>• 明码标价，总价确认</li>
                    <li>• 服务时间和人员安排</li>
                    <li>• 双方权利义务</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 连接线 */}
            <div className="hidden md:block w-1 h-16 bg-softblue-200 mx-auto my-8"></div>

            {/* 步骤 4 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-softblue-600 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-soft">
                  4
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-warm-900 mb-3">
                  💐 服务执行
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  专业团队按照合同约定的服务方案，提供遗体接运、冷藏、整容化妆、灵堂布置、告别仪式、火化、安葬等一站式服务。服务过程中会有专人负责协调各个环节，确保服务顺利进行。
                </p>
                <div className="bg-softblue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-softblue-900 mb-2">服务内容：</h3>
                  <ul className="text-text-secondary space-y-1">
                    <li>• 遗体接运与冷藏</li>
                    <li>• 整容化妆与穿衣</li>
                    <li>• 灵堂布置与告别仪式</li>
                    <li>• 火化与骨灰安置</li>
                    <li>• 后续手续代办</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 连接线 */}
            <div className="hidden md:block w-1 h-16 bg-softblue-200 mx-auto my-8"></div>

            {/* 步骤 5 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-softgreen-500 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-soft">
                  5
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-warm-900 mb-3">
                  💝 后续关怀
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  服务完成后，我们会进行电话回访，了解家属对服务的满意度。同时提供后续的祭祀指导、周年祭提醒等关怀服务。如有任何疑问或需要帮助，可随时联系我们的客服。
                </p>
                <div className="bg-softgreen-50 rounded-lg p-4">
                  <h3 className="font-semibold text-softgreen-900 mb-2">关怀服务：</h3>
                  <ul className="text-text-secondary space-y-1">
                    <li>• 服务满意度回访</li>
                    <li>• 祭祀指导与建议</li>
                    <li>• 重要纪念日提醒</li>
                    <li>• 心理咨询与支持</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 服务优势 */}
      <section className="py-16 warm-gradient">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-warm-900">
            我们的服务优势
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">24 小时响应</h3>
              <p className="text-text-secondary leading-relaxed">
                全年无休，24 小时服务热线，市区内 1 小时快速响应，无论何时何地，我们都在您身边。
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">价格透明</h3>
              <p className="text-text-secondary leading-relaxed">
                所有服务项目公开标价，签订正式合同，绝无隐形消费，让您明明白白消费。
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">专业团队</h3>
              <p className="text-text-secondary leading-relaxed">
                所有服务人员均经过专业培训，持证上岗，拥有丰富的行业经验和人文关怀精神。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 soft-blue-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-softblue-900 mb-4">
            需要帮助？我们随时为您服务
          </h2>
          <p className="text-xl text-softblue-700 mb-8 max-w-2xl mx-auto">
            如果您对我们的服务流程有任何疑问，或需要立即安排殡葬服务，请随时联系我们
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:02112345678" 
              className="btn btn-primary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            >
              📞 立即拨打 021-12345678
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
