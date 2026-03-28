import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 创建管理员账户
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { phone: '13800138000' },
    update: {},
    create: {
      name: '管理员',
      phone: '13800138000',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  // 创建服务项目
  const services = [
    {
      name: '遗体接运服务',
      category: '遗体接运',
      price: 500,
      description: '24 小时专业遗体接运服务，快速响应，妥善安置',
    },
    {
      name: '遗体冷藏',
      category: '遗体接运',
      price: 200,
      description: '专业遗体冷藏保存，卫生安全',
    },
    {
      name: '告别仪式策划',
      category: '殡仪服务',
      price: 3000,
      description: '个性化告别仪式策划与布置，让逝者体面离去',
    },
    {
      name: '遗体化妆整容',
      category: '殡仪服务',
      price: 800,
      description: '专业遗体化妆整容，恢复逝者安详面容',
    },
    {
      name: '火化服务',
      category: '火化服务',
      price: 1500,
      description: '专业火化服务，庄重肃穆',
    },
    {
      name: '骨灰盒',
      category: '火化服务',
      price: 800,
      description: '多种材质骨灰盒可选，做工精良',
    },
    {
      name: '墓地推荐',
      category: '安葬服务',
      price: 0,
      description: '免费墓地推荐与陪同选购，提供多家墓园选择',
    },
    {
      name: '安葬仪式',
      category: '安葬服务',
      price: 2000,
      description: '庄重安葬仪式，让逝者安息',
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: services.indexOf(service) + 1 },
      update: service,
      create: service,
    });
  }

  // 创建网站设置
  const settings = [
    {
      key: 'site_phone',
      value: '021-12345678',
      desc: '24 小时服务热线',
    },
    {
      key: 'site_address',
      value: '上海市浦东新区 XXX 路 XXX 号',
      desc: '服务地址',
    },
    {
      key: 'site_email',
      value: 'info@example.com',
      desc: '联系邮箱',
    },
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }

  // 创建示例文章
  const articles = [
    {
      title: '上海殡葬服务流程详解',
      category: '殡葬知识',
      content: `
        <h2>一、服务流程概述</h2>
        <p>上海殡葬服务主要包括以下几个环节：</p>
        <ol>
          <li>电话咨询：24 小时热线咨询，了解基本需求</li>
          <li>上门服务：专业人员上门接洽，协助办理相关手续</li>
          <li>方案确认：根据家属需求，确认服务方案与价格</li>
          <li>服务执行：专业团队提供殡葬服务</li>
          <li>后续服务：安葬服务、祭祀服务等</li>
        </ol>
        
        <h2>二、服务价格</h2>
        <p>我们的服务价格公开透明，无任何隐形消费。具体价格请参考官网价格公示或致电咨询。</p>
        
        <h2>三、注意事项</h2>
        <ul>
          <li>准备好逝者的身份证明、死亡证明等相关证件</li>
          <li>提前了解殡葬服务流程，做好心理准备</li>
          <li>选择正规殡葬服务机构，确保服务质量</li>
        </ul>
      `,
      seoKeywords: '上海殡葬流程，殡葬服务指南',
      seoDesc: '详细介绍上海殡葬服务的完整流程，包括遗体接运、殡仪服务、火化服务等各个环节，让您了解殡葬服务的注意事项。',
      isPublished: true,
      publishedAt: new Date(),
    },
    {
      title: '如何选择墓地 - 上海墓地选购指南',
      category: '殡葬知识',
      content: `
        <h2>一、墓地选择要点</h2>
        <p>选择墓地时，需要考虑以下几个方面：</p>
        <ul>
          <li>地理位置：交通便利性，方便日后祭祀</li>
          <li>环境条件：墓园环境、绿化、管理等</li>
          <li>价格因素：根据经济能力选择合适的墓地</li>
          <li>合法性：选择合法经营的墓园</li>
        </ul>
        
        <h2>二、上海主要墓园介绍</h2>
        <p>上海地区有多个合法经营的墓园，包括：</p>
        <ul>
          <li>福寿园</li>
          <li>滨海古园</li>
          <li>松鹤墓园</li>
          <li>其他合法墓园</li>
        </ul>
        
        <h2>三、购买流程</h2>
        <ol>
          <li>准备相关证件（死亡证明、经办人身份证等）</li>
          <li>实地考察墓园</li>
          <li>选择墓位</li>
          <li>签订购墓合同</li>
          <li>支付费用</li>
          <li>办理安葬手续</li>
        </ol>
      `,
      seoKeywords: '上海墓地，墓地选购，墓园选择',
      seoDesc: '上海墓地选购完全指南，介绍墓地选择的注意事项、上海主要墓园以及购买流程，帮助您做出合适的选择。',
      isPublished: true,
      publishedAt: new Date(),
    },
    {
      title: '殡葬服务价格公示',
      category: '价格公示',
      content: `
        <h2>服务价格清单</h2>
        <p>以下为我们的标准服务价格，所有价格公开透明，无隐形消费：</p>
        
        <h3>遗体接运服务</h3>
        <ul>
          <li>遗体接运：500 元起</li>
          <li>遗体冷藏：200 元/天</li>
        </ul>
        
        <h3>殡仪服务</h3>
        <ul>
          <li>告别仪式策划：3000 元起</li>
          <li>遗体化妆整容：800 元起</li>
        </ul>
        
        <h3>火化服务</h3>
        <ul>
          <li>火化服务：1500 元</li>
          <li>骨灰盒：800 元起（多种款式可选）</li>
        </ul>
        
        <h3>安葬服务</h3>
        <ul>
          <li>墓地推荐：免费</li>
          <li>安葬仪式：2000 元起</li>
        </ul>
        
        <p>注：具体价格可能因服务内容和个人需求有所不同，请以实际报价为准。</p>
      `,
      seoKeywords: '殡葬服务价格，上海殡葬收费',
      seoDesc: '上海殡葬服务价格公示，包括遗体接运、殡仪服务、火化服务、安葬服务等各项服务的详细收费标准。',
      isPublished: true,
      publishedAt: new Date(),
    },
  ];

  for (const article of articles) {
    await prisma.article.upsert({
      where: { id: articles.indexOf(article) + 1 },
      update: article,
      create: article,
    });
  }

  console.log('种子数据创建完成！');
  console.log('- 管理员账户：13800138000 / admin123');
  console.log('- 服务项目：8 个');
  console.log('- 网站设置：3 个');
  console.log('- 示例文章：3 篇');
}

main()
  .catch((e) => {
    console.error('种子数据创建失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
