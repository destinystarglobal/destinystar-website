'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Briefcase, Building2, Users, Rocket } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Navbar() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'sectors', 'about', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  const navItems = [
    { id: 'services', label: t.nav.services, icon: Briefcase },
    { id: 'sectors', label: t.nav.sectors, icon: Building2 },
    { id: 'about', label: t.nav.about, icon: Users },
    { id: 'contact', label: t.nav.start, icon: Rocket },
  ]
  
  const navItemsDesktop = [
    { id: 'services', label: t.nav.services },
    { id: 'sectors', label: t.nav.sectors },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.start },
  ]

  // Premium Logo Fragment Assembly Animation
  function PremiumLogoLoader() {
    const [mounted, setMounted] = useState(false)
    const [animationComplete, setAnimationComplete] = useState(false)
    const [shouldAnimate, setShouldAnimate] = useState(false)
    const hasAnimatedRef = useRef(false)
    const animationStartedRef = useRef(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const logoSize = 160
    const fragmentCount = 12

    // Create fragments with realistic scatter pattern - only once
    const fragments = useRef(
      Array.from({ length: fragmentCount }).map((_, i) => {
        const angle = (i / fragmentCount) * Math.PI * 2
        const distance = 200 + Math.random() * 100
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance
        return {
          id: i,
          x,
          y,
          rotation: angle * (180 / Math.PI) + (Math.random() - 0.5) * 180,
          delay: i * 0.05,
          scale: 0.3 + Math.random() * 0.4,
        }
      })
    ).current

    useEffect(() => {
      // Prevent any re-runs if animation has already started
      if (animationStartedRef.current) return

      // Mark as started immediately to prevent any re-triggers
      animationStartedRef.current = true

      // Only animate on homepage and if not already shown in session
      if (isHomePage) {
        const hasAnimated = sessionStorage.getItem('logo-animated')
        if (!hasAnimated) {
          setShouldAnimate(true)
          sessionStorage.setItem('logo-animated', 'true')
          setMounted(true)
          const timer = setTimeout(() => {
            setAnimationComplete(true)
          }, 3500)
          return () => clearTimeout(timer)
        } else {
          // Already animated, show logo immediately
          setMounted(true)
          setAnimationComplete(true)
        }
      } else {
        // Not homepage, show logo immediately
        setMounted(true)
        setAnimationComplete(true)
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []) // Run only once on mount

    if (!mounted) return null

    return (
      <div
        ref={containerRef}
        className="fixed top-8 right-8 z-50"
        style={{ width: logoSize, height: logoSize }}
      >
        <motion.button
          onClick={() => scrollToSection('hero')}
          className="relative w-full h-full cursor-pointer"
          whileHover={animationComplete ? { scale: 1.05 } : {}}
          whileTap={animationComplete ? { scale: 0.95 } : {}}
        >
          {/* Fragment pieces flying in */}
          {shouldAnimate && !animationComplete && (
            <AnimatePresence mode="wait">
              {fragments.map((fragment) => (
                <motion.div
                  key={`fragment-${fragment.id}`}
                  className="absolute inset-0"
                  initial={{
                    x: fragment.x,
                    y: fragment.y,
                    opacity: 0,
                    scale: fragment.scale,
                    rotate: fragment.rotation,
                  }}
                  animate={{
                    x: 0,
                    y: 0,
                    opacity: [0, 0.9, 0.7, 0.5, 0],
                    scale: [fragment.scale, 1.3, 1.1, 1, 1],
                    rotate: [fragment.rotation, fragment.rotation + 180, fragment.rotation + 360, 0, 0],
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    duration: 1.4,
                    delay: fragment.delay,
                    times: [0, 0.25, 0.5, 0.75, 1],
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  style={{
                    zIndex: fragmentCount - fragment.id,
                  }}
                >
                    <div className="relative w-full h-full">
                      {/* Fragment mask using clip-path */}
                      <div
                        style={{
                          clipPath: (() => {
                            const patterns = [
                              'polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)',
                              'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)',
                              'polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)',
                              'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)',
                              'polygon(25% 0%, 75% 0%, 75% 25%, 25% 25%)',
                              'polygon(25% 25%, 75% 25%, 75% 50%, 25% 50%)',
                              'polygon(25% 50%, 75% 50%, 75% 75%, 25% 75%)',
                              'polygon(25% 75%, 75% 75%, 75% 100%, 25% 100%)',
                              'polygon(0% 25%, 25% 25%, 25% 75%, 0% 75%)',
                              'polygon(75% 25%, 100% 25%, 100% 75%, 75% 75%)',
                              'polygon(0% 0%, 25% 0%, 25% 25%, 0% 25%)',
                              'polygon(75% 0%, 100% 0%, 100% 25%, 75% 25%)',
                            ]
                            return patterns[fragment.id % patterns.length]
                          })(),
                          filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.6))',
                        }}
                      >
                        <Logo size="2xl" animated={false} />
                      </div>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          )}

          {/* Energy particles */}
          <AnimatePresence>
            {shouldAnimate && !animationComplete && (
              <>
                {Array.from({ length: 16 }).map((_, i) => {
                  const angle = (i / 16) * Math.PI * 2
                  const distance = 180
                  return (
                    <motion.div
                      key={`particle-${i}`}
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${
                          i % 2 === 0 ? 'rgba(139, 92, 246, 1)' : 'rgba(96, 165, 250, 1)'
                        } 0%, transparent 70%)`,
                        boxShadow: `0 0 6px ${i % 2 === 0 ? 'rgba(139, 92, 246, 0.8)' : 'rgba(96, 165, 250, 0.8)'}`,
                      }}
                      initial={{
                        x: 0,
                        y: 0,
                        opacity: 0,
                        scale: 0,
                      }}
                      animate={{
                        x: Math.cos(angle) * distance,
                        y: Math.sin(angle) * distance,
                        opacity: [0, 1, 0.9, 0],
                        scale: [0, 1.2, 1, 0],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 1.8,
                        delay: 0.6 + (i * 0.03),
                        times: [0, 0.2, 0.6, 1],
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                    />
                  )
                })}
              </>
            )}
          </AnimatePresence>

          {/* Main logo - appears after assembly */}
          <motion.div
            initial={false}
            animate={
              animationComplete
                ? { opacity: 1, scale: 1 }
                : shouldAnimate
                ? {
                    opacity: [0, 0, 0, 0, 0.6, 1],
                    scale: [0.7, 0.7, 0.7, 0.8, 0.95, 1],
                  }
                : { opacity: 1, scale: 1 }
            }
            transition={
              animationComplete || !shouldAnimate
                ? { duration: 0 }
                : {
                    duration: 0.8,
                    delay: 2.2,
                    ease: [0.34, 1.56, 0.64, 1],
                  }
            }
            className="relative z-30"
          >
            <Logo size="2xl" animated={false} />
          </motion.div>

          {/* Assembly flash effect */}
          <AnimatePresence>
            {shouldAnimate && !animationComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 0, 0, 0.8, 0.4, 0],
                  scale: [0.8, 0.8, 1.5, 1.2, 1, 1],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 2,
                  times: [0, 0.3, 0.5, 0.7, 0.9, 1],
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 blur-2xl pointer-events-none z-20"
                style={{ mixBlendMode: 'screen' }}
              />
            )}
          </AnimatePresence>

          {/* Continuous glow after assembly */}
          {animationComplete && (
            <motion.div
              animate={{
                opacity: [0.2, 0.4, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500/30 to-secondary-500/30 blur-2xl pointer-events-none -z-10"
            />
          )}

          {/* Ripple effect on assembly */}
          <AnimatePresence>
            {shouldAnimate && !animationComplete && (
              <>
                {[0, 1].map((i) => (
                  <motion.div
                    key={`ripple-${i}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: [0, 0.6, 0],
                      scale: [0.8, 1.8, 2.2],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      delay: 2.1 + i * 0.2,
                      ease: 'easeOut',
                    }}
                    className="absolute inset-0 rounded-full border-2 border-primary-400/40 pointer-events-none z-10"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    )
  }

  return (
    <>
      {/* Floating Navigation Dots - Desktop (Original) */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4"
      >
        {navItemsDesktop.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="relative group"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <div
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-primary-600 scale-125'
                  : 'bg-gray-400 group-hover:bg-primary-400'
              }`}
            />
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* Premium Logo with Fragment Assembly */}
      <PremiumLogoLoader />

      {/* Language Switcher - Desktop */}
      <div className="fixed top-8 left-8 z-50 hidden lg:block">
        <LanguageSwitcher />
      </div>

      {/* Mobile Menu Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 left-8 z-50 lg:hidden bg-white/90 backdrop-blur-xl p-3 rounded-2xl shadow-lg border border-gray-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {/* Mobile Menu - Redesigned */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -400 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -400 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-80 lg:hidden overflow-hidden"
            >
              {/* Background with gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-secondary-500/10" />
              
              {/* Glass effect overlay */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl border-r border-white/10" />
              
              {/* Animated background orbs */}
              <motion.div
                className="absolute top-20 -right-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute bottom-20 -left-20 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
              />
              
              {/* Content */}
              <div className="relative flex flex-col h-full p-8 pt-20">
                {/* Logo/Brand */}
                <motion.button
                  onClick={() => {
                    scrollToSection('hero')
                    setIsOpen(false)
                  }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-left mb-12 group flex items-center gap-4"
                >
                  <Logo size="lg" animated />
                  <div>
                    <div className="text-2xl font-black bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient mb-1">
                      DestinyStar
                    </div>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full group-hover:w-24 transition-all duration-300" />
                  </div>
                </motion.button>
                
                {/* Navigation Items */}
                <div className="flex-1 flex flex-col gap-3">
                  {navItems.map((item, index) => {
                    const Icon = item.icon
                    const isActive = activeSection === item.id
                    
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => {
                          scrollToSection(item.id)
                          setIsOpen(false)
                        }}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                        className={`relative group flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r from-primary-500/20 via-secondary-500/20 to-primary-500/20 border border-primary-500/30'
                            : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary-400/30'
                        }`}
                        whileHover={{ x: 4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Active Glow */}
                        {isActive && (
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-secondary-400/20 rounded-2xl blur-xl"
                            animate={{
                              opacity: [0.5, 0.8, 0.5],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        )}
                        
                        {/* Icon */}
                        <div className={`relative p-3 rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-br from-primary-500/30 to-secondary-500/30 border border-primary-400/40'
                            : 'bg-white/5 border border-white/10 group-hover:bg-primary-500/10 group-hover:border-primary-400/30'
                        }`}>
                          <Icon className={`w-6 h-6 transition-all duration-300 ${
                            isActive
                              ? 'text-white'
                              : 'text-gray-400 group-hover:text-primary-400'
                          }`} />
                          
                          {/* Icon Glow */}
                          {isActive && (
                            <motion.div
                              className="absolute inset-0 rounded-xl bg-primary-400/40 blur-md"
                              animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.6, 0, 0.6],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                            />
                          )}
                        </div>
                        
                        {/* Label */}
                        <span className={`text-lg font-bold transition-all duration-300 ${
                          isActive
                            ? 'text-white'
                            : 'text-gray-300 group-hover:text-white'
                        }`}>
                          {item.label}
                        </span>
                        
                        {/* Active Indicator */}
                        {isActive && (
                          <motion.div
                            className="ml-auto w-2 h-2 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 shadow-lg shadow-primary-500/50"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                          />
                        )}
                      </motion.button>
                    )
                  })}
                </div>
                
                {/* Language Switcher - Mobile */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-4"
                >
                  <LanguageSwitcher />
                </motion.div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="mt-auto pt-8 border-t border-white/10"
                >
                  <p className="text-xs text-gray-500 text-center">
                    © {new Date().getFullYear()} DestinyStar
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
