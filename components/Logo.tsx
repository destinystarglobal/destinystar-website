'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  animated?: boolean
}

const sizeMap = {
  sm: 40,
  md: 60,
  lg: 80,
  xl: 120,
  '2xl': 160,
}

export default function Logo({ className = '', size = 'md', animated = false }: LogoProps) {
  const logoSize = sizeMap[size]
  
  // Using SVG for better scalability and crisp rendering at any size
  const logoSrc = '/Destiny Star Global Logo.svg'
  
  const LogoContent = () => (
    <div className={`flex items-center justify-center ${className}`} style={{ width: logoSize, height: logoSize }}>
      <img
        src={logoSrc}
        alt="DestinyStar Logo"
        className="max-w-full max-h-full object-contain"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.05, rotate: 5 }}
        className="inline-block"
      >
        <LogoContent />
      </motion.div>
    )
  }

  return <LogoContent />
}

