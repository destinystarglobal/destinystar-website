'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Target, Users, Award, TrendingUp, Sparkles } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  
  const stats = [
    { icon: Target, value: '100+', label: t.about.stats.projects.label, sublabel: t.about.stats.projects.sublabel },
    { icon: Users, value: '50+', label: t.about.stats.clients.label, sublabel: t.about.stats.clients.sublabel },
    { icon: Award, value: '98%', label: t.about.stats.satisfaction.label, sublabel: t.about.stats.satisfaction.sublabel },
    { icon: TrendingUp, value: '5+', label: t.about.stats.experience.label, sublabel: t.about.stats.experience.sublabel },
  ]

  const values = [
    {
      title: t.about.values.innovation.title,
      description: t.about.values.innovation.description,
      icon: Sparkles,
    },
    {
      title: t.about.values.client.title,
      description: t.about.values.client.description,
      icon: Users,
    },
    {
      title: t.about.values.quality.title,
      description: t.about.values.quality.description,
      icon: Award,
    },
    {
      title: t.about.values.transparent.title,
      description: t.about.values.transparent.description,
      icon: Target,
    },
  ]
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-20 md:py-28 bg-gradient-to-b from-white via-gray-50 to-black overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          style={{ 
            y,
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                              radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)`,
          }}
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        animate={{ x: ['-8px', '0px', '8px', '0px', '-8px'] }}
        transition={{ duration: 55, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 md:mb-24"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center group"
            >
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 mb-4 group-hover:shadow-lg group-hover:shadow-primary-500/50 transition-all">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-700 font-bold text-lg">{stat.label}</div>
              <div className="text-gray-500 text-sm">{stat.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-bold text-primary-600 mb-4 tracking-wider uppercase"
            >
              {t.about.mission.label}
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
              {t.about.mission.title1}
              <span className="block bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                {t.about.mission.title2}
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl blur-2xl" />
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gray-200 shadow-2xl">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                {t.about.mission.text1}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t.about.mission.text2}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-bold text-primary-600 mb-4 tracking-wider uppercase"
          >
            {t.about.values.label}
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-12">
            {t.about.values.title1}
            <span className="block bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              {t.about.values.title2}
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 h-full group-hover:border-primary-500/50 transition-all">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 mb-6">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
