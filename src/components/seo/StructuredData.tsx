import Script from 'next/script';

interface StructuredDataProps {
  type?: 'LocalBusiness' | 'Service' | 'Article' | 'BreadcrumbList';
  data: Record<string, any>;
}

export function StructuredData({ type = 'LocalBusiness', data }: StructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return (
    <Script
      id={`structured-data-${type.toLowerCase()}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// 本地商家结构化数据
export function LocalBusinessData() {
  const data = {
    name: '上海殡葬服务中心',
    description: '提供上海地区专业殡葬一条龙服务，包括遗体接运、殡仪服务、火化服务、安葬服务等',
    telephone: '021-12345678',
    email: 'info@shbz.com',
    url: 'https://shfw.homes',
    address: {
      '@type': 'PostalAddress',
      addressLocality: '上海市',
      addressRegion: '浦东新区',
      streetAddress: 'XX 路 XX 号',
      postalCode: '200120',
      addressCountry: 'CN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '31.2304',
      longitude: '121.4737',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    priceRange: '¥¥¥',
    image: 'https://shfw.homes/og-image.jpg',
    sameAs: [
      'https://weibo.com/yourprofile',
      'https://www.zhihu.com/people/yourprofile',
    ],
    areaServed: {
      '@type': 'City',
      name: '上海',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '殡葬服务项目',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '遗体接运服务',
            description: '24 小时专业遗体接运服务',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '殡仪服务',
            description: '专业殡仪告别仪式服务',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '火化服务',
            description: '火化及骨灰处理服务',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '安葬服务',
            description: '墓地安葬及后续服务',
          },
        },
      ],
    },
  };

  return <StructuredData type="LocalBusiness" data={data} />;
}

// 服务结构化数据
export function ServiceData() {
  const data = {
    serviceType: '殡葬服务',
    provider: {
      '@type': 'LocalBusiness',
      name: '上海殡葬服务中心',
    },
    areaServed: {
      '@type': 'City',
      name: '上海',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '殡葬服务套餐',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '基础殡葬套餐',
            description: '包含遗体接运、冷藏、火化等基础服务',
            offers: {
              '@type': 'Offer',
              price: '5000.00',
              priceCurrency: 'CNY',
              availability: 'https://schema.org/InStock',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '标准殡葬套餐',
            description: '包含遗体接运、告别仪式、火化等服务',
            offers: {
              '@type': 'Offer',
              price: '10000.00',
              priceCurrency: 'CNY',
              availability: 'https://schema.org/InStock',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '高端殡葬套餐',
            description: '包含全套殡葬服务及高端告别仪式',
            offers: {
              '@type': 'Offer',
              price: '20000.00',
              priceCurrency: 'CNY',
              availability: 'https://schema.org/InStock',
            },
          },
        },
      ],
    },
  };

  return <StructuredData type="Service" data={data} />;
}

// 面包屑导航结构化数据
export function BreadcrumbData({ items }: { items: Array<{ name: string; url: string }> }) {
  const data = {
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <StructuredData type="BreadcrumbList" data={data} />;
}

// 文章结构化数据
export function ArticleData({
  title,
  description,
  image,
  datePublished,
  dateModified,
  author,
}: {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: string;
}) {
  const data = {
    headline: title,
    description: description,
    image: [image],
    datePublished: datePublished,
    dateModified: dateModified,
    author: {
      '@type': 'Organization',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: '上海殡葬服务中心',
      logo: {
        '@type': 'ImageObject',
        url: 'https://shfw.homes/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://shfw.homes/articles/' + title,
    },
  };

  return <StructuredData type="Article" data={data} />;
}
