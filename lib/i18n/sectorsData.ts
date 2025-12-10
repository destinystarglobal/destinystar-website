// Sector data extracted for translation purposes
// This helps maintain consistency across translations

export const sectorKeys = [
  'healthcare',
  'retail',
  'education',
  'restaurants',
  'realEstate',
  'professionalServices',
  'automotive',
  'fitness',
  'creativeAgencies',
  'entertainment',
  'photography',
  'travel',
  'beauty',
  'construction',
  'homeServices',
  'landscaping',
  'fashion',
  'cafes',
  'publishing',
  'gaming',
] as const

export type SectorKey = typeof sectorKeys[number]


