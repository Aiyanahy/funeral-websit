import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '关于我们 - 上海殡葬服务中心',
  description: '上海殡葬服务中心是一家专注于高端丧礼策划、全程殡葬礼仪指导的专业机构，秉承"礼敬天地 · 圆满生命"的宗旨，提供有温度、有尊严的殡葬服务。',
};

export default function AboutPage() {
  return (
    <div className="warm-gradient min-h-screen">
      {/* 页面标题 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-6xl mb-6">🕊️</div>
            <h1 className="text-4xl font-bold text-warm-900 mb-4">
              关于上海殡葬服务中心
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              礼敬生命 · 圆满人生
            </p>
          </div>
        </div>
      </section>

      {/* 机构简介 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl font-bold text-warm-900 mb-6">
                专注高端殡葬礼仪服务
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                上海殡葬服务中心是一家经民政部门批准成立的专业殡葬服务机构，成立于 2010 年，总部位于上海市浦东新区。我们致力于为上海市民提供专业、透明、有温度的一站式殡葬服务。
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                多年来，我们始终秉承"礼敬天地 · 圆满生命"的宗旨，已为超过 10000 个家庭提供了优质的殡葬服务，赢得了广泛的社会赞誉和家属信赖。
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-warm-50 rounded-lg">
                  <div className="text-3xl font-bold text-softblue-600 mb-2">10+</div>
                  <div className="text-sm text-text-secondary">年行业经验</div>
                </div>
                <div className="text-center p-4 bg-warm-50 rounded-lg">
                  <div className="text-3xl font-bold text-softblue-600 mb-2">10000+</div>
                  <div className="text-sm text-text-secondary">服务家庭</div>
                </div>
                <div className="text-center p-4 bg-warm-50 rounded-lg">
                  <div className="text-3xl font-bold text-softblue-600 mb-2">99%</div>
                  <div className="text-sm text-text-secondary">客户满意度</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-softblue-50 to-warm-100 rounded-2xl p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-9xl mb-6">🕊️</div>
                <p className="text-2xl text-warm-800 font-bold mb-2">让生命更有尊严</p>
                <p className="text-text-secondary">让生者得到慰藉</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 企业理念 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">企业理念</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              传承中华传统礼仪文化，融合现代服务理念
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-gradient-to-br from-warm-50 to-white rounded-xl shadow-soft border border-warm-100">
              <div className="text-7xl mb-6">🙏</div>
              <h3 className="text-2xl font-bold text-warm-900 mb-4">企业宗旨</h3>
              <p className="text-text-secondary leading-relaxed text-lg">
                礼敬天地 · 圆满生命
              </p>
              <p className="text-text-secondary mt-4 leading-relaxed">
                我们以敬畏之心对待每一个生命，用专业的服务让逝者安息，让生者无憾
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-warm-50 to-white rounded-xl shadow-soft border border-warm-100">
              <div className="text-7xl mb-6">💝</div>
              <h3 className="text-2xl font-bold text-warm-900 mb-4">服务理念</h3>
              <p className="text-text-secondary leading-relaxed text-lg">
                专业 · 温暖 · 可靠
              </p>
              <p className="text-text-secondary mt-4 leading-relaxed">
                用专业的技能、温暖的态度、可靠的服务，陪伴家属度过人生最艰难的时刻
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-warm-50 to-white rounded-xl shadow-soft border border-warm-100">
              <div className="text-7xl mb-6">🌟</div>
              <h3 className="text-2xl font-bold text-warm-900 mb-4">企业愿景</h3>
              <p className="text-text-secondary leading-relaxed text-lg">
                成为最受信赖的殡葬服务品牌
              </p>
              <p className="text-text-secondary mt-4 leading-relaxed">
                以卓越的品质和人文关怀，树立行业标杆，推动殡葬行业健康发展
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 企业文化 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">企业文化</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-softblue-50 to-white p-8 rounded-xl shadow-soft">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">平等开放</h3>
              <p className="text-text-secondary leading-relaxed">
                我们没有森严的等级，每一位员工都是平等的。我们尊重每一位员工的意见和创意，营造开放包容的工作氛围。
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-softblue-50 to-white p-8 rounded-xl shadow-soft">
              <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">顾客至上</h3>
              <p className="text-text-secondary leading-relaxed">
                我们坚信"顾客高于一切"，崇尚以顾客为中心的服务理念。我们深知，只有让顾客满意，才能赢得社会的认可。
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-softblue-50 to-white p-8 rounded-xl shadow-soft">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-xl font-bold text-warm-900 mb-3">追求卓越</h3>
              <p className="text-text-secondary leading-relaxed">
                我们相信，创造极致的顾客体验，顾客必会回馈我们。因此，我们不断追求服务品质的提升，力求做到最好。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 服务优势 */}
      <section className="py-16 soft-blue-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">我们的优势</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              选择我们，选择专业、放心、安心的服务
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">🎓</div>
                <h3 className="text-xl font-bold text-warm-900">专业团队</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                拥有经验丰富的礼仪师、心理咨询师和专业服务人员，所有员工均经过严格培训，持证上岗
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">💎</div>
                <h3 className="text-xl font-bold text-warm-900">高端品质</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                注重服务细节，提供高品质的殡葬用品、场地布置和仪式策划，让告别更有尊严
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">💰</div>
                <h3 className="text-xl font-bold text-warm-900">价格透明</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                所有服务明码标价，签订正式合同，无任何隐形消费，让家属放心
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">🕐</div>
                <h3 className="text-xl font-bold text-warm-900">24 小时服务</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                全年无休，随时响应，市区内 1 小时快速上门，为家属提供及时帮助
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">🌸</div>
                <h3 className="text-xl font-bold text-warm-900">人文关怀</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                关注家属情感需求，提供心理慰藉、悲伤辅导和后续关怀服务
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">✅</div>
                <h3 className="text-xl font-bold text-warm-900">一站式服务</h3>
              </div>
              <p className="text-text-secondary leading-relaxed">
                从临终关怀到安葬服务，提供全方位、一站式服务，让家属省心省力
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 办公环境 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">办公环境</h2>
            <p className="text-text-secondary text-lg">
              井然有序的布置，明亮开放的办公环境
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-warm-100 to-softblue-50 rounded-2xl p-12 text-center">
              <div className="text-8xl mb-6">🏢</div>
              <h3 className="text-2xl font-bold text-warm-900 mb-4">
                专业 · 整洁 · 温馨
              </h3>
              <p className="text-text-secondary leading-relaxed max-w-2xl mx-auto">
                我们的办公环境宽敞明亮，设施齐全。在这里，我们的专业团队用严谨的态度和温暖的服务，为每一个家庭操办丧事，让逝者安息，让生者安心。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 服务承诺 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">服务承诺</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex gap-4 p-6 bg-warm-50 rounded-xl">
              <div className="text-3xl">📋</div>
              <div>
                <h3 className="font-bold text-warm-900 mb-2">签订合同</h3>
                <p className="text-text-secondary text-sm">
                  所有服务均签订正式合同，明确服务内容和价格，保障双方权益
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 bg-warm-50 rounded-xl">
              <div className="text-3xl">💵</div>
              <div>
                <h3 className="font-bold text-warm-900 mb-2">明码标价</h3>
                <p className="text-text-secondary text-sm">
                  所有服务项目公开透明，无隐形消费，让每一分钱都花得明白
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 bg-warm-50 rounded-xl">
              <div className="text-3xl">👨‍💼</div>
              <div>
                <h3 className="font-bold text-warm-900 mb-2">专业人员</h3>
                <p className="text-text-secondary text-sm">
                  所有服务人员均经过专业培训，持证上岗，提供标准化服务
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 bg-warm-50 rounded-xl">
              <div className="text-3xl">⭐</div>
              <div>
                <h3 className="font-bold text-warm-900 mb-2">满意保障</h3>
                <p className="text-text-secondary text-sm">
                  如对服务不满意，可拨打投诉热线，我们将及时处理并改进
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section className="py-16 bg-gradient-to-r from-softblue-600 to-softblue-500">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">联系我们</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <div className="text-4xl mb-3">�</div>
                <h3 className="text-white font-semibold mb-2">地址</h3>
                <p className="text-white/90">上海市浦东新区 XX 路 XX 号</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <div className="text-4xl mb-3">�</div>
                <h3 className="text-white font-semibold mb-2">24 小时服务热线</h3>
                <a href="tel:02112345678" className="text-white text-lg hover:underline">
                  021-12345678
                </a>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <div className="text-4xl mb-3">📧</div>
                <h3 className="text-white font-semibold mb-2">邮箱</h3>
                <a href="mailto:info@shbz.com" className="text-white/90 hover:underline">
                  info@shbz.com
                </a>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-block bg-white text-softblue-600 px-8 py-4 rounded-lg font-bold hover:bg-softblue-50 transition shadow-lg text-lg"
            >
              在线咨询
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
