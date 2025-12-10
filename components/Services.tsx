'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Code, Smartphone, ShoppingCart, Search, Palette, Zap, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import ServiceModal from './ServiceModal'

export default function Services() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [selectedService, setSelectedService] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const services = [
    {
      icon: Code,
      title: t.services.items.custom.title,
      description: t.services.items.custom.description,
      color: 'from-blue-500 to-cyan-500',
      detailedInfo: {
        overview: 'We build custom web solutions tailored to your specific business needs. Our development team uses cutting-edge technologies to create scalable, maintainable applications that grow with your business.',
        solutions: [
          'Tailored solutions built from scratch to match your requirements',
          'Modern tech stack including React, Next.js, Node.js, and more',
          'Scalable architecture designed for future growth',
          'Custom integrations with third-party services and APIs',
          'Full-stack development including backend services',
          'Database design and optimization for performance',
        ],
        features: [
          'Custom Architecture',
          'API Development',
          'Database Design',
          'Third-party Integrations',
          'Scalable Infrastructure',
          'Code Optimization',
        ],
        benefits: [
          'Solutions perfectly aligned with your business goals',
          'Scalable systems that grow with your needs',
          'Faster time-to-market with optimized development',
          'Better performance through custom optimization',
        ],
      },
    },
    {
      icon: Smartphone,
      title: t.services.items.responsive.title,
      description: t.services.items.responsive.description,
      color: 'from-purple-500 to-pink-500',
      detailedInfo: {
        overview: 'Every device is different, and your website should look and work perfectly on all of them. We create responsive designs that adapt seamlessly to any screen size, ensuring your users have an optimal experience everywhere.',
        solutions: [
          'Mobile-first design approach for optimal mobile experience',
          'Touch-optimized interactions and gestures',
          'Cross-browser compatibility testing and optimization',
          'Adaptive layouts that work on all screen sizes',
          'Progressive Web App (PWA) capabilities',
          'Fast loading optimized for mobile networks',
        ],
        features: [
          'Mobile-First Design',
          'Touch Optimization',
          'Cross-Browser Support',
          'Adaptive Layouts',
          'PWA Capabilities',
          'Mobile Optimization',
        ],
        benefits: [
          'Reach more users across all devices',
          'Improved user experience on mobile devices',
          'Better search rankings with mobile-friendly design',
          'Increased conversions from mobile users',
        ],
      },
    },
    {
      icon: ShoppingCart,
      title: t.services.items.ecommerce.title,
      description: t.services.items.ecommerce.description,
      color: 'from-orange-500 to-red-500',
      detailedInfo: {
        overview: 'Transform your business with a powerful e-commerce platform. We build online stores that not only look great but also convert visitors into customers with seamless shopping experiences and secure payment processing.',
        solutions: [
          'Secure payment gateway integration (Stripe, PayPal, etc.)',
          'Shopping cart and streamlined checkout system',
          'Comprehensive inventory management system',
          'Order tracking and automated notifications',
          'Customer accounts with order history',
          'Product reviews and ratings system',
        ],
        features: [
          'Payment Gateway',
          'Shopping Cart',
          'Inventory Management',
          'Order Tracking',
          'Customer Accounts',
          'Product Reviews',
        ],
        benefits: [
          '24/7 sales capability reaching customers globally',
          'Increased revenue through online sales',
          'Reduced overhead costs compared to physical stores',
          'Better customer insights through analytics',
        ],
      },
    },
    {
      icon: Search,
      title: t.services.items.seo.title,
      description: t.services.items.seo.description,
      color: 'from-green-500 to-emerald-500',
      detailedInfo: {
        overview: 'Get found online with our comprehensive SEO services. We optimize your website to rank higher in search results, driving organic traffic and increasing your visibility to potential customers.',
        solutions: [
          'On-page SEO optimization for better rankings',
          'Meta tags and structured data implementation',
          'Fast page load speeds for better user experience',
          'Mobile-friendly design for mobile search rankings',
          'XML sitemap generation and submission',
          'Google Analytics and Search Console integration',
        ],
        features: [
          'On-Page SEO',
          'Meta Tags',
          'Structured Data',
          'Sitemap Generation',
          'Analytics Integration',
          'Performance Optimization',
        ],
        benefits: [
          'Higher search engine rankings',
          'Increased organic traffic',
          'Better visibility to potential customers',
          'Long-term sustainable growth',
        ],
      },
    },
    {
      icon: Palette,
      title: t.services.items.design.title,
      description: t.services.items.design.description,
      color: 'from-indigo-500 to-purple-500',
      detailedInfo: {
        overview: 'Beautiful design meets intuitive functionality. We create user interfaces that not only look stunning but also provide exceptional user experiences that keep visitors engaged and drive conversions.',
        solutions: [
          'User-centered design process focused on your audience',
          'Intuitive navigation and user experience optimization',
          'Brand-consistent visual identity across all pages',
          'Accessibility compliance (WCAG) for inclusive design',
          'Interactive animations and smooth transitions',
          'High-fidelity prototypes before development',
        ],
        features: [
          'UI/UX Design',
          'Brand Identity',
          'Accessibility',
          'Animations',
          'Prototyping',
          'User Testing',
        ],
        benefits: [
          'Improved user engagement and satisfaction',
          'Higher conversion rates through better UX',
          'Stronger brand recognition and consistency',
          'Better accessibility for all users',
        ],
      },
    },
    {
      icon: Zap,
      title: t.services.items.performance.title,
      description: t.services.items.performance.description,
      color: 'from-yellow-500 to-orange-500',
      detailedInfo: {
        overview: 'Speed matters. We optimize every aspect of your website for lightning-fast load times and smooth performance, ensuring your visitors never wait and always have a seamless experience.',
        solutions: [
          'Optimized code and assets for faster loading',
          'CDN integration for global content delivery',
          'Image optimization and lazy loading',
          'Code splitting and bundling for efficiency',
          'Advanced caching strategies',
          'Performance monitoring and analytics',
        ],
        features: [
          'Code Optimization',
          'CDN Integration',
          'Image Optimization',
          'Code Splitting',
          'Caching Strategies',
          'Performance Monitoring',
        ],
        benefits: [
          'Faster page load times improve user experience',
          'Better search rankings with fast performance',
          'Reduced bounce rates from impatient users',
          'Lower hosting costs through optimization',
        ],
      },
    },
  ]

  const handleServiceClick = (service: any) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])

  return (
    <>
    <section
      ref={ref}
      id="services"
      className="relative py-20 md:py-28 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        animate={{ x: ['-10px', '0px', '10px', '0px', '-10px'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-bold text-primary-400 mb-4 tracking-wider uppercase"
          >
            {t.services.title}
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-black text-white mb-6">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </motion.div>

        <motion.div
          style={{ y }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => handleServiceClick(service)}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 h-full hover:border-primary-500/50 transition-all duration-500">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-primary-400 font-semibold"
                >
                  Learn more
                  <ArrowUpRight className="w-5 h-5" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>

    {/* Modal */}
    <ServiceModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      service={selectedService}
    />
  </>
  )
}
