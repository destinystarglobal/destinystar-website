// This file will contain the complete translation structure
// Due to size, we'll import and merge with the main content.ts file

// Helper function to create sector translation structure
export const createSectorTranslation = (data: {
  title: string
  description: string
  benefits: string[]
  overview: string
  solutions: string[]
  features: string[]
  results: string[]
}) => ({
  title: data.title,
  description: data.description,
  benefits: data.benefits,
  overview: data.overview,
  solutions: data.solutions,
  features: data.features,
  results: data.results,
})

// This will be used to generate complete translations
export const sectorTranslationTemplate = {
  title: '',
  description: '',
  benefits: [] as string[],
  overview: '',
  solutions: [] as string[],
  features: [] as string[],
  results: [] as string[],
}


