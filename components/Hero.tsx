'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const codeLines = [
  "const destinyStar = createAgency({",
  "  name: 'DestinyStar',",
  "  stack: ['Next.js', 'TypeScript', 'Tailwind'],",
  "  focus: ['UX', 'Performance', 'Brand'],",
  "})",
  "",
  "async function launchProject(brief) {",
  "  const strategy = await defineStrategy(brief)",
  "  const design = await craftInterface(strategy)",
  "  return deployToProd(design)",
  "}",
  "",
  "launchProject('Your next big idea 🚀')",
]

export default function Hero() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Responsive animation values - minimal/no upward movement on mobile to prevent overflow
  const animationX = isMobile 
    ? [0, 3, 5, 6, 5, 3, 0, -3, -5, -6, -5, -3, 0]
    : [0, 14, 24, 28, 24, 14, 0, -14, -24, -28, -24, -14, 0]
  
  // On mobile, only allow downward and horizontal movement to prevent top overflow
  const animationY = isMobile
    ? [0, 0, 0, 0, 2, 3, 4, 3, 2, 0, 0, 0, 0]
    : [-28, -24, -14, 0, 14, 24, 28, 24, 14, 0, -14, -24, -28]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-start md:items-center justify-center overflow-hidden bg-black pt-20 md:pt-0"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-30"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500 rounded-full blur-3xl opacity-30"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-0"
      >
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 pt-2 md:pt-0"
          >
            <div className="overflow-visible pb-6 md:pb-0">
              <motion.h1
                className="mb-8 space-y-2 inline-block"
                animate={{
                  // circular / orbital path for the whole headline block
                  // Responsive animation - smaller range on mobile
                  x: animationX,
                  y: animationY,
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
              <motion.span
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="inline-block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mr-3"
              >
                {t.hero.headline1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="inline-block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mr-3"
              >
                {t.hero.headline2}
              </motion.span>
              <span className="mt-3 flex flex-wrap items-baseline gap-3">
                <motion.span
                  initial={{ opacity: 0, x: -80 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  className="inline-block bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black"
                >
                  {t.hero.headline3}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -80 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="inline-block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white"
                >
                  {t.hero.headline4}
                </motion.span>
              </span>
            </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-primary-500/50 transition-all"
              >
                {t.hero.cta1}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                onClick={() => {
                  const element = document.getElementById('sectors')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full text-lg font-bold border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-md transition-all"
              >
                {t.hero.cta2}
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Element / Code Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[420px] md:h-[520px] lg:h-[640px] lg:mt-6"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 backdrop-blur-2xl border border-white/10 p-8">
              <div className="h-full w-full rounded-2xl bg-gradient-to-br from-slate-950/80 via-slate-900/80 to-slate-950/80 backdrop-blur-xl relative overflow-hidden px-5 pt-6 pb-4 border border-white/5">
                {/* Top bar / tabs */}
                <div className="flex items-center justify-between mb-4 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-red-500/70" />
                    <span className="inline-flex h-2 w-2 rounded-full bg-amber-400/70" />
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/70" />
                    <span className="ml-4 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 font-mono text-[10px] text-slate-300">
                      destinar-star/launch.tsx
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 hidden md:inline">
                    NEXT • TYPE-SAFE • LIVE
                  </span>
                </div>

                {/* Animated pseudo-code lines */}
                <div className="relative h-full font-mono text-[11px] md:text-xs leading-relaxed text-slate-200/90">
                  {codeLines.map((line, i) => (
                    <motion.div
                      key={i}
                      className="absolute left-0 right-0 flex items-center gap-2"
                      style={{ top: `${6 + i * 7}%` }}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: [0, 1, 0], x: [0, 6, 0] }}
                      transition={{
                        duration: 3,
                        delay: i * 0.25,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    >
                      <span className="w-4 text-[10px] text-slate-500 select-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-400/80 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                      <code className="whitespace-pre text-sky-100/90">
                        {line}
                      </code>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
