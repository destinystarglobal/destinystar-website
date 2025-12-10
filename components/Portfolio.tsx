'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'Zenith Medical Group',
    description: 'Healthcare website with patient portal, appointment booking, and telemedicine integration for a multi-location medical practice.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    category: 'Healthcare',
    gradient: 'from-blue-500 via-cyan-500 to-blue-600',
    features: ['Patient Portal', 'Appointment Booking', 'Telemedicine', 'HIPAA Compliant'],
    results: '40% increase in online appointments',
    layout: 'healthcare',
  },
  {
    title: 'Bella Vista Realty',
    description: 'Real estate platform with property listings, virtual tours, and lead management system for a growing real estate agency.',
    tech: ['React', 'Node.js', 'MongoDB', 'Cloudinary'],
    category: 'Real Estate',
    gradient: 'from-amber-500 via-yellow-500 to-amber-600',
    features: ['Property Listings', 'Virtual Tours', 'Lead Capture', 'CRM Integration'],
    results: '60% more qualified leads',
    layout: 'realestate',
  },
  {
    title: 'Artisan Coffee Co.',
    description: 'E-commerce website for specialty coffee roaster with subscription service, online ordering, and loyalty program.',
    tech: ['Next.js', 'Shopify', 'Stripe', 'Framer Motion'],
    category: 'E-commerce',
    gradient: 'from-amber-600 via-orange-500 to-amber-700',
    features: ['Online Store', 'Subscription Service', 'Loyalty Program', 'Order Tracking'],
    results: '3x increase in online sales',
    layout: 'ecommerce',
  },
  {
    title: 'FitLife Gym & Wellness',
    description: 'Fitness center website with class scheduling, membership portal, and online training programs.',
    tech: ['React', 'Firebase', 'Stripe', 'Vercel'],
    category: 'Fitness',
    gradient: 'from-green-500 via-emerald-500 to-green-600',
    features: ['Class Scheduling', 'Member Portal', 'Online Training', 'Payment Processing'],
    results: '50% increase in memberships',
    layout: 'fitness',
  },
  {
    title: 'Creative Minds Agency',
    description: 'Portfolio website for design agency showcasing projects, team, and services with interactive case studies.',
    tech: ['Next.js', 'GSAP', 'Three.js', 'Contentful'],
    category: 'Creative Agency',
    gradient: 'from-purple-500 via-pink-500 to-purple-600',
    features: ['Portfolio Gallery', 'Case Studies', 'Team Profiles', 'Project Inquiry'],
    results: '2x more client inquiries',
    layout: 'agency',
  },
  {
    title: 'TechLearn Academy',
    description: 'Online learning platform with course management, student dashboard, and video streaming for tech education.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
    category: 'Education',
    gradient: 'from-indigo-500 via-blue-500 to-indigo-600',
    features: ['Course Management', 'Student Dashboard', 'Video Streaming', 'Progress Tracking'],
    results: '500+ active students',
    layout: 'education',
  },
  {
    title: 'Luxe Beauty Salon',
    description: 'Beauty salon website with appointment booking, service menu, and gift card system.',
    tech: ['React', 'Node.js', 'MongoDB', 'SendGrid'],
    category: 'Beauty & Spa',
    gradient: 'from-rose-500 via-pink-500 to-rose-600',
    features: ['Appointment Booking', 'Service Menu', 'Gift Cards', 'Client Portal'],
    results: '35% increase in bookings',
    layout: 'beauty',
  },
  {
    title: 'Urban Bites Restaurant',
    description: 'Restaurant website with online ordering, menu display, and reservation system.',
    tech: ['Next.js', 'Stripe', 'Twilio', 'Vercel'],
    category: 'Restaurant',
    gradient: 'from-orange-500 via-red-500 to-orange-600',
    features: ['Online Ordering', 'Reservations', 'Menu Display', 'Order Tracking'],
    results: '45% increase in orders',
    layout: 'restaurant',
  },
  {
    title: 'GreenScape Landscaping',
    description: 'Landscaping company website showcasing projects, services, and quote request system.',
    tech: ['React', 'Node.js', 'Cloudinary', 'EmailJS'],
    category: 'Landscaping',
    gradient: 'from-emerald-500 via-green-500 to-emerald-600',
    features: ['Project Gallery', 'Service Packages', 'Quote Requests', 'Before/After'],
    results: '70% more project inquiries',
    layout: 'landscaping',
  },
]

// Component to render personalized layouts
const ProjectMockup = ({ layout, gradient }: { layout: string; gradient: string }) => {
  switch (layout) {
    case 'healthcare':
      return (
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="h-16 bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">Zenith Medical</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Services</span>
              <span>Doctors</span>
              <span>Appointments</span>
            </div>
          </div>
          {/* Hero */}
          <div className="flex-1 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 flex items-center">
            <div className="flex-1">
              <div className="h-8 bg-blue-600/20 rounded w-2/3 mb-3" />
              <div className="h-4 bg-blue-400/20 rounded w-3/4 mb-2" />
              <div className="h-4 bg-blue-400/20 rounded w-1/2 mb-4" />
              <div className="h-10 bg-blue-600 rounded-full w-32" />
            </div>
            <div className="w-32 h-32 bg-blue-200/30 rounded-full" />
          </div>
          {/* Features */}
          <div className="h-20 bg-white border-t border-gray-200 flex items-center justify-around px-6">
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-blue-100 rounded-full" />
              <div className="h-2 bg-gray-200 rounded w-16" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-cyan-100 rounded-full" />
              <div className="h-2 bg-gray-200 rounded w-16" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-blue-100 rounded-full" />
              <div className="h-2 bg-gray-200 rounded w-16" />
            </div>
          </div>
        </div>
      )
    
    case 'realestate':
      return (
        <div className="h-full flex flex-col bg-gray-50">
          {/* Header */}
          <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            <div className="font-bold text-amber-600 text-lg">Bella Vista Realty</div>
            <div className="flex gap-3 text-gray-600 text-sm">
              <span>Buy</span>
              <span>Sell</span>
              <span>Rent</span>
            </div>
          </div>
          {/* Search Bar */}
          <div className="h-20 bg-amber-50 flex items-center px-6">
            <div className="flex-1 h-12 bg-white rounded-lg border-2 border-amber-400 flex items-center px-4">
              <div className="h-4 bg-gray-300 rounded w-3/4" />
            </div>
          </div>
          {/* Property Grid */}
          <div className="flex-1 p-6 grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="h-20 bg-gradient-to-br from-amber-200 to-yellow-200" />
                <div className="p-2">
                  <div className="h-3 bg-gray-200 rounded w-2/3 mb-1" />
                  <div className="h-2 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'ecommerce':
      return (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="h-16 bg-gradient-to-r from-amber-700 to-orange-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">Artisan Coffee</div>
            <div className="flex gap-4 text-white/90">
              <span className="text-sm">Shop</span>
              <span className="text-sm">Subscribe</span>
              <div className="w-8 h-8 bg-white/20 rounded-full" />
            </div>
          </div>
          {/* Hero Product */}
          <div className="h-32 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center px-6 gap-4">
            <div className="w-24 h-24 bg-amber-200 rounded-lg" />
            <div className="flex-1">
              <div className="h-5 bg-amber-300/40 rounded w-2/3 mb-2" />
              <div className="h-4 bg-amber-200/40 rounded w-1/2 mb-3" />
              <div className="h-8 bg-amber-600 rounded-full w-24" />
            </div>
          </div>
          {/* Product Grid */}
          <div className="flex-1 p-4 grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-50 rounded border border-gray-200">
                <div className="h-16 bg-amber-100 rounded-t" />
                <div className="p-2">
                  <div className="h-2 bg-gray-200 rounded w-full mb-1" />
                  <div className="h-2 bg-gray-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'fitness':
      return (
        <div className="h-full flex flex-col bg-gray-900">
          {/* Header */}
          <div className="h-14 bg-green-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">FitLife</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Classes</span>
              <span>Membership</span>
              <span>Book</span>
            </div>
          </div>
          {/* Hero */}
          <div className="h-32 bg-gradient-to-br from-green-600 to-emerald-600 flex items-center px-6">
            <div className="flex-1">
              <div className="h-6 bg-white/20 rounded w-3/4 mb-3" />
              <div className="h-4 bg-white/15 rounded w-1/2 mb-3" />
              <div className="h-9 bg-white rounded-full w-28" />
            </div>
          </div>
          {/* Class Schedule */}
          <div className="flex-1 p-4 space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-3 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/30 rounded-lg" />
                <div className="flex-1">
                  <div className="h-3 bg-gray-600 rounded w-2/3 mb-1" />
                  <div className="h-2 bg-gray-700 rounded w-1/3" />
                </div>
                <div className="h-6 bg-green-500 rounded-full w-16" />
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'agency':
      return (
        <div className="h-full flex flex-col bg-black">
          {/* Header */}
          <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">Creative Minds</div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <span>Work</span>
              <span>About</span>
              <span>Contact</span>
            </div>
          </div>
          {/* Hero */}
          <div className="flex-1 bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center">
            <div className="text-center">
              <div className="h-12 bg-white/10 rounded w-64 mx-auto mb-4" />
              <div className="h-6 bg-white/5 rounded w-48 mx-auto mb-6" />
              <div className="h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-32 mx-auto" />
            </div>
          </div>
          {/* Portfolio Grid */}
          <div className="h-24 border-t border-gray-800 grid grid-cols-4 gap-0">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-r border-gray-800 last:border-0" />
            ))}
          </div>
        </div>
      )
    
    case 'education':
      return (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="h-14 bg-indigo-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">TechLearn</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Courses</span>
              <span>Dashboard</span>
              <span>Progress</span>
            </div>
          </div>
          {/* Hero */}
          <div className="h-24 bg-gradient-to-r from-indigo-50 to-blue-50 flex items-center px-6">
            <div className="flex-1">
              <div className="h-5 bg-indigo-200/50 rounded w-2/3 mb-2" />
              <div className="h-3 bg-indigo-100/50 rounded w-1/2" />
            </div>
            <div className="w-16 h-16 bg-indigo-200 rounded-lg" />
          </div>
          {/* Course Cards */}
          <div className="flex-1 p-4 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 rounded-lg border border-gray-200 p-3 flex gap-3">
                <div className="w-20 h-16 bg-indigo-100 rounded" />
                <div className="flex-1">
                  <div className="h-3 bg-gray-300 rounded w-3/4 mb-2" />
                  <div className="h-2 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-2 bg-indigo-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'beauty':
      return (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="h-16 bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">Luxe Beauty</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Services</span>
              <span>Book</span>
              <span>Gallery</span>
            </div>
          </div>
          {/* Hero */}
          <div className="h-32 bg-gradient-to-br from-rose-50 to-pink-50 flex items-center px-6 gap-4">
            <div className="w-24 h-24 bg-rose-200 rounded-full" />
            <div className="flex-1">
              <div className="h-5 bg-rose-300/40 rounded w-2/3 mb-2" />
              <div className="h-4 bg-rose-200/40 rounded w-1/2 mb-3" />
              <div className="h-8 bg-rose-500 rounded-full w-28" />
            </div>
          </div>
          {/* Services */}
          <div className="flex-1 p-4 grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg border border-rose-100 p-3">
                <div className="h-16 bg-rose-100 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded w-2/3 mb-1" />
                <div className="h-2 bg-gray-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'restaurant':
      return (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="h-14 bg-gradient-to-r from-orange-600 to-red-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">Urban Bites</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Menu</span>
              <span>Order</span>
              <span>Reserve</span>
            </div>
          </div>
          {/* Hero */}
          <div className="h-28 bg-gradient-to-br from-orange-50 to-red-50 flex items-center px-6">
            <div className="flex-1">
              <div className="h-6 bg-orange-200/50 rounded w-3/4 mb-2" />
              <div className="h-4 bg-orange-100/50 rounded w-1/2 mb-3" />
              <div className="flex gap-2">
                <div className="h-8 bg-orange-600 rounded-full w-24" />
                <div className="h-8 bg-white border-2 border-orange-600 rounded-full w-24" />
              </div>
            </div>
          </div>
          {/* Menu Items */}
          <div className="flex-1 p-4 space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 flex gap-3">
                <div className="w-16 h-16 bg-orange-100 rounded" />
                <div className="flex-1">
                  <div className="h-3 bg-gray-300 rounded w-2/3 mb-1" />
                  <div className="h-2 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-4 bg-orange-500 rounded-full w-16" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'landscaping':
      return (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="h-14 bg-emerald-600 flex items-center justify-between px-6">
            <div className="text-white font-bold text-lg">GreenScape</div>
            <div className="flex gap-4 text-white/90 text-sm">
              <span>Services</span>
              <span>Gallery</span>
              <span>Quote</span>
            </div>
          </div>
          {/* Hero */}
          <div className="h-32 bg-gradient-to-br from-emerald-50 to-green-50 flex items-center px-6">
            <div className="flex-1">
              <div className="h-6 bg-emerald-200/50 rounded w-3/4 mb-2" />
              <div className="h-4 bg-emerald-100/50 rounded w-1/2 mb-3" />
              <div className="h-8 bg-emerald-600 rounded-full w-28" />
            </div>
            <div className="w-24 h-24 bg-emerald-200 rounded-lg" />
          </div>
          {/* Project Gallery */}
          <div className="flex-1 p-4 grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                <div className="h-20 bg-gradient-to-br from-emerald-200 to-green-200" />
                <div className="p-2">
                  <div className="h-2 bg-gray-300 rounded w-2/3 mb-1" />
                  <div className="h-2 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    default:
      return (
        <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <div className="text-white/20 text-sm">Website Preview</div>
        </div>
      )
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      ref={ref}
      id="portfolio"
      className="relative py-32 md:py-48 bg-white overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0,0,0) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-bold text-primary-600 mb-4 tracking-wider uppercase"
          >
            Our Work
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-black text-gray-900 mb-6">
            Featured
            <span className="block bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl">
            Real websites we've built for businesses across various industries
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Browser Window */}
              <div className="relative h-64 overflow-hidden bg-gray-900">
                {/* Browser Bar */}
                <div className="absolute top-0 left-0 right-0 h-10 bg-gray-800 flex items-center px-4 gap-2 border-b border-gray-700 z-10">
                  <div className="flex gap-1.5 mr-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="h-6 flex-1 bg-gray-700/50 rounded-full" />
                </div>

                {/* Personalized Website Mockup */}
                <div className="absolute inset-0 top-10">
                  <ProjectMockup layout={project.layout} gradient={project.gradient} />
                </div>

                {/* Category Badge */}
                <div className="absolute top-14 left-4 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center gap-2 z-20">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium text-white/90">{project.category}</span>
                </div>

                {/* Results Badge */}
                <div className="absolute top-14 right-4 px-3 py-1 bg-emerald-500/90 backdrop-blur-md rounded-full border border-emerald-400/40 z-20">
                  <span className="text-xs font-bold text-white">{project.results}</span>
                </div>

                {/* Tech Stack Strip */}
                <div className="absolute bottom-3 left-4 right-4 z-20">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-0.5 bg-black/40 backdrop-blur-md text-white text-[10px] font-medium rounded border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-primary-600 font-semibold text-sm group-hover:text-primary-700 transition-colors"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 border border-gray-200 shadow-xl">
              <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                Ready to See Your Project Here?
              </h3>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's build something amazing together
              </p>
              <motion.button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:shadow-primary-500/50 transition-all duration-300"
              >
                Start Your Project
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
