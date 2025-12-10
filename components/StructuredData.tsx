export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://destinystar.com'
  
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DestinyStar',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/Destiny Star Global Logo.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/Destiny Star Global Logo.png`,
    description: 'Transform your digital presence with cutting-edge web solutions. Expert web development services tailored to your business needs.',
    sameAs: [
      // Add your social media profiles here
      // 'https://www.linkedin.com/company/destinystar',
      // 'https://twitter.com/destinystar',
      // 'https://www.facebook.com/destinystar',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      // Add your contact email here
      // email: 'contact@destinystar.com',
    },
    address: {
      '@type': 'PostalAddress',
      // Add your business address here
      // addressCountry: 'US',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DestinyStar',
    url: siteUrl,
    description: 'Modern web development agency specializing in cutting-edge web solutions, responsive design, and digital transformation.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'DestinyStar',
    description: 'Professional web development and design services',
    provider: {
      '@type': 'Organization',
      name: 'DestinyStar',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/Destiny Star Global Logo.png`,
        width: 512,
        height: 512,
      },
    },
    areaServed: 'Worldwide',
    serviceType: [
      'Web Development',
      'Web Design',
      'E-commerce Development',
      'Custom Web Applications',
      'Responsive Design',
      'SEO Optimization',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  )
}

