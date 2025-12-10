import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://destinystar.com'
  const languages = ['en', 'fr', 'de', 'es', 'it', 'pt']

  const entries: MetadataRoute.Sitemap = []

  // Main page with all language variants
  languages.forEach((lang) => {
    entries.push({
      url: lang === 'en' ? baseUrl : `${baseUrl}/?lang=${lang}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: lang === 'en' ? 1 : 0.9,
    })
  })

  return entries
}



