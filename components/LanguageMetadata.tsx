'use client'

import { useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

// Language to locale mapping for HTML lang attribute
const languageToLocale: Record<string, string> = {
  en: 'en',
  fr: 'fr',
  de: 'de',
  es: 'es',
  it: 'it',
  pt: 'pt',
}

export default function LanguageMetadata() {
  const { language } = useLanguage()

  useEffect(() => {
    // Update HTML lang attribute
    const locale = languageToLocale[language] || 'en'
    document.documentElement.lang = locale

    // Update document title based on language
    const titles: Record<string, string> = {
      en: 'DestinyStar - Modern Web Development Agency | Transform Your Digital Presence',
      fr: 'DestinyStar - Agence de Développement Web Moderne | Transformez Votre Présence Numérique',
      de: 'DestinyStar - Moderne Webentwicklungsagentur | Transformieren Sie Ihre Digitale Präsenz',
      es: 'DestinyStar - Agencia de Desarrollo Web Moderna | Transforma Tu Presencia Digital',
      it: 'DestinyStar - Agenzia di Sviluppo Web Moderna | Trasforma la Tua Presenza Digitale',
      pt: 'DestinyStar - Agência de Desenvolvimento Web Moderna | Transforme Sua Presença Digital',
    }

    const descriptions: Record<string, string> = {
      en: 'Transform your digital presence with cutting-edge web solutions. Expert web development services tailored to your business needs.',
      fr: 'Transformez votre présence numérique avec des solutions web de pointe. Services de développement web experts adaptés à vos besoins.',
      de: 'Transformieren Sie Ihre digitale Präsenz mit modernsten Web-Lösungen. Experte Webentwicklungsdienste, die auf Ihre Bedürfnisse zugeschnitten sind.',
      es: 'Transforma tu presencia digital con soluciones web de vanguardia. Servicios expertos de desarrollo web adaptados a tus necesidades.',
      it: 'Trasforma la tua presenza digitale con soluzioni web all\'avanguardia. Servizi esperti di sviluppo web su misura per le tue esigenze.',
      pt: 'Transforme sua presença digital com soluções web de ponta. Serviços especializados de desenvolvimento web adaptados às suas necessidades.',
    }

    document.title = titles[language] || titles.en

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', descriptions[language] || descriptions.en)
    }

    // Update Open Graph locale
    const ogLocale = document.querySelector('meta[property="og:locale"]')
    if (ogLocale) {
      const ogLocales: Record<string, string> = {
        en: 'en_US',
        fr: 'fr_FR',
        de: 'de_DE',
        es: 'es_ES',
        it: 'it_IT',
        pt: 'pt_PT',
      }
      ogLocale.setAttribute('content', ogLocales[language] || 'en_US')
    }

    // Update Open Graph title
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', titles[language] || titles.en)
    }

    // Update Open Graph description
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) {
      ogDescription.setAttribute('content', descriptions[language] || descriptions.en)
    }

    // Update Twitter title
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) {
      twitterTitle.setAttribute('content', titles[language] || titles.en)
    }

    // Update Twitter description
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescription) {
      twitterDescription.setAttribute('content', descriptions[language] || descriptions.en)
    }
  }, [language])

  return null
}

