'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ArrowRight } from 'lucide-react'
import { LucideIcon } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  service: {
    icon: LucideIcon
    title: string
    description: string
    color: string
    detailedInfo: {
      overview: string
      solutions: string[]
      features: string[]
      benefits: string[]
    }
  } | null
}

export default function ServiceModal({ isOpen, onClose, service }: ServiceModalProps) {
  const { t } = useLanguage()
  if (!service) return null

  const scrollToContact = () => {
    onClose()
    setTimeout(() => {
      const element = document.getElementById('contact')
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-gray-800/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-300 group"
              >
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {/* Header */}
              <div className={`relative bg-gradient-to-br ${service.color} p-8 md:p-12 rounded-t-3xl`}>
                <div className="absolute inset-0 bg-black/20 rounded-t-3xl" />
                <div className="relative z-10">
                  <div className="inline-flex p-4 rounded-2xl bg-white/20 backdrop-blur-md mb-6">
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-xl text-white/90 leading-relaxed">
                    {service.detailedInfo.overview}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 space-y-12">
                {/* Solutions Section */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <div className={`w-1 h-8 bg-gradient-to-b ${service.color} rounded-full`} />
                    What We Deliver
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {service.detailedInfo.solutions.map((solution, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 bg-gray-800/50 rounded-xl border border-white/5"
                      >
                        <div className={`mt-1 p-2 rounded-lg bg-gradient-to-br ${service.color} flex-shrink-0`}>
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-gray-300 leading-relaxed">{solution}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Features Section */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <div className={`w-1 h-8 bg-gradient-to-b ${service.color} rounded-full`} />
                    Key Features
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {service.detailedInfo.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-white/5 hover:border-opacity-30 transition-all"
                      >
                        <p className="text-gray-300 font-medium">{feature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Benefits Section */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <div className={`w-1 h-8 bg-gradient-to-b ${service.color} rounded-full`} />
                    Benefits for Your Business
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {service.detailedInfo.benefits.map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-xl border border-primary-500/20"
                      >
                        <ArrowRight className="w-5 h-5 text-primary-400 flex-shrink-0 mt-1" />
                        <p className="text-gray-300 leading-relaxed">{benefit}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-2xl blur-xl opacity-30`} />
                  <div className="relative bg-gray-800/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                    <h3 className="text-3xl font-bold text-white mb-4">
                      Ready to Get Started?
                    </h3>
                    <p className="text-gray-400 mb-6 text-lg">
                      Let's discuss how we can implement {service.title.toLowerCase()} for your project.
                    </p>
                    <motion.button
                      onClick={scrollToContact}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`bg-gradient-to-r ${service.color} text-white px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-lg transition-all duration-300 flex items-center gap-2`}
                    >
                      Start Your Project
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}


