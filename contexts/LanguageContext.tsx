'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { LanguageCode, languages } from '@/lib/i18n/translations'
import { translations } from '@/lib/i18n/content'

type Translations = typeof translations.en

const LanguageContext = createContext<{
  language: LanguageCode
  setLanguage: (lang: LanguageCode) => void
  t: Translations
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('en')

  useEffect(() => {
    // First, check URL parameter for language
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      const urlLang = urlParams.get('lang') as LanguageCode
      
      if (urlLang && urlLang in languages) {
        setLanguageState(urlLang)
        localStorage.setItem('language', urlLang)
        return
      }

      // Then, load saved language from localStorage
      const saved = localStorage.getItem('language') as LanguageCode
      if (saved && saved in languages) {
        setLanguageState(saved)
      }
    }
  }, [])

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang)
      // Update URL without page reload
      const url = new URL(window.location.href)
      url.searchParams.set('lang', lang)
      window.history.replaceState({}, '', url.toString())
    }
  }

  // Use English as fallback for incomplete translations
  const getTranslation = (lang: LanguageCode): typeof translations.en => {
    const langTranslations = translations[lang]
    if (langTranslations && typeof langTranslations === 'object' && Object.keys(langTranslations).length > 0) {
      // Deep merge with English to fill in missing keys, especially for sectors
      const merged = { ...translations.en, ...langTranslations } as typeof translations.en
      
      // Deep merge sectors to ensure all sectors are available
      if (langTranslations.sectors && translations.en.sectors) {
        const mergedSectors: any = { ...translations.en.sectors }
        
        // Overlay language-specific sectors
        Object.keys(langTranslations.sectors).forEach((key) => {
          const sectorKey = key as keyof typeof langTranslations.sectors
          const langSector = langTranslations.sectors[sectorKey]
          const enSector = sectorKey in translations.en.sectors ? (translations.en.sectors as any)[sectorKey] : null
          
          if (langSector && typeof langSector === 'object' && enSector && typeof enSector === 'object') {
            // Deep merge: use English as base, overlay with language-specific
            mergedSectors[sectorKey] = { ...enSector, ...langSector }
          } else if (langSector) {
            mergedSectors[sectorKey] = langSector
          }
        })
        
        merged.sectors = mergedSectors as typeof translations.en.sectors
      }
      
      return merged
    }
    return translations.en
  }
  
  const t = getTranslation(language)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

