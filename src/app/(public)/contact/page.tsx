'use client';

import { useState } from 'react';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined, ClockCircleOutlined, SendOutlined } from '@ant-design/icons';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加实际的提交逻辑
    console.log('表单提交:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <PhoneOutlined className="text-3xl" />,
      title: '联系电话',
      content: '021-12345678',
      subtext: '24 小时服务热线',
      link: 'tel:02112345678',
    },
    {
      icon: <MailOutlined className="text-3xl" />,
      title: '电子邮箱',
      content: 'info@shbz.com',
      subtext: '工作日 24 小时内回复',
      link: 'mailto:info@shbz.com',
    },
    {
      icon: <EnvironmentOutlined className="text-3xl" />,
      title: '服务地址',
      content: '上海市浦东新区 XX 路 XX 号',
      subtext: '市区内 1 小时上门',
      link: '#',
    },
    {
      icon: <ClockCircleOutlined className="text-3xl" />,
      title: '服务时间',
      content: '全年无休 24 小时',
      subtext: '节假日正常服务',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-softblue-50 to-white">
      {/* 页面标题 */}
      <section className="bg-gradient-to-r from-softblue-600 to-softblue-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">联系我们</h1>
          <p className="text-xl text-softblue-100 max-w-2xl mx-auto">
            我们随时为您提供专业的殡葬服务咨询
          </p>
        </div>
      </section>

      {/* 联系方式卡片 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="bg-white rounded-2xl p-6 text-center shadow-soft hover:shadow-medium transition-all hover:-translate-y-1"
              >
                <div className="text-softblue-600 mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">{item.title}</h3>
                <p className="text-softblue-600 font-semibold mb-1">{item.content}</p>
                <p className="text-sm text-text-muted">{item.subtext}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 地图和联系表单 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 地图位置 */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-warm-900">服务中心位置</h2>
                <p className="text-text-muted mt-2">欢迎前来咨询，我们为您提供专业的服务</p>
              </div>
              <div className="h-96 bg-softblue-50 flex items-center justify-center">
                <div className="text-center p-8">
                  <EnvironmentOutlined className="text-6xl text-softblue-400 mb-4" />
                  <p className="text-warm-900 font-semibold mb-2">上海市浦东新区 XX 路 XX 号</p>
                  <p className="text-text-muted text-sm">
                    地铁 X 号线 XX 站 X 号口出，步行 5 分钟即到
                  </p>
                  <a
                    href="https://uri.amap.com/marker?position=121.5,31.2&name=上海殡葬服务中心"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-3 bg-softblue-600 text-white rounded-lg hover:bg-softblue-700 transition"
                  >
                    打开高德地图导航
                  </a>
                </div>
              </div>
            </div>

            {/* 联系表单 */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-warm-900">在线留言</h2>
                <p className="text-text-muted mt-2">填写下方表单，我们将尽快与您联系</p>
              </div>
              <div className="p-6">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="text-xl font-bold text-warm-900 mb-2">留言提交成功</h3>
                    <p className="text-text-muted">我们将在 24 小时内与您联系</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-warm-900 mb-2">
                        您的姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-softblue-500 focus:border-transparent transition"
                        placeholder="请输入您的姓名"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-warm-900 mb-2">
                          联系电话 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-softblue-500 focus:border-transparent transition"
                          placeholder="请输入您的手机号"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-warm-900 mb-2">
                          电子邮箱
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-softblue-500 focus:border-transparent transition"
                          placeholder="请输入您的邮箱"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-warm-900 mb-2">
                        咨询主题 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-softblue-500 focus:border-transparent transition"
                        placeholder="请输入咨询主题"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-warm-900 mb-2">
                        留言内容 <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-softblue-500 focus:border-transparent transition resize-none"
                        placeholder="请详细描述您的需求..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-softblue-600 to-softblue-500 text-white rounded-lg font-semibold hover:from-softblue-700 hover:to-softblue-600 transition flex items-center justify-center gap-2 shadow-soft"
                    >
                      <SendOutlined />
                      提交留言
                    </button>

                    <p className="text-xs text-text-muted text-center">
                      提交即表示您同意我们的
                      <a href="#" className="text-softblue-600 hover:underline">
                        隐私政策
                      </a>
                      和
                      <a href="#" className="text-softblue-600 hover:underline">
                        服务条款
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ 常见问题 */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-warm-900 text-center mb-8">常见问题</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <details className="group bg-softblue-50 rounded-xl p-6 cursor-pointer">
              <summary className="flex justify-between items-center font-semibold text-warm-900 list-none">
                <span>如何联系你们上门服务？</span>
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-text-muted leading-relaxed">
                您可以拨打我们的 24 小时服务热线 021-12345678，或者通过在线留言表单提交需求。
                我们会在 15 分钟内与您联系，市区内 1 小时上门服务。
              </p>
            </details>

            <details className="group bg-softblue-50 rounded-xl p-6 cursor-pointer">
              <summary className="flex justify-between items-center font-semibold text-warm-900 list-none">
                <span>服务费用如何计算？</span>
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-text-muted leading-relaxed">
                我们的服务费用透明公开，根据您选择的服务项目和规格进行计算。
                具体价格请参考我们的价格公示页面，无任何隐形消费。
              </p>
            </details>

            <details className="group bg-softblue-50 rounded-xl p-6 cursor-pointer">
              <summary className="flex justify-between items-center font-semibold text-warm-900 list-none">
                <span>可以提供哪些服务？</span>
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-text-muted leading-relaxed">
                我们提供遗体接运、告别仪式、火化服务、骨灰安葬等一站式殡葬服务。
                同时也提供殡葬咨询、手续代办等增值服务。
              </p>
            </details>

            <details className="group bg-softblue-50 rounded-xl p-6 cursor-pointer">
              <summary className="flex justify-between items-center font-semibold text-warm-900 list-none">
                <span>是否可以定制个性化服务？</span>
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-text-muted leading-relaxed">
                是的，我们可以根据逝者生前的意愿和家属的需求，提供个性化的告别仪式定制服务。
                请与我们的工作人员详细沟通您的需求。
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 紧急提示 */}
      <section className="py-8 bg-gradient-to-r from-softblue-600 to-softblue-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-4">如有紧急需求，请立即拨打 24 小时服务热线</p>
          <a
            href="tel:02112345678"
            className="inline-block px-8 py-4 bg-white text-softblue-600 rounded-lg font-bold text-xl hover:bg-softblue-50 transition shadow-soft"
          >
            <PhoneOutlined className="mr-2" />
            021-12345678
          </a>
        </div>
      </section>
    </div>
  );
}
