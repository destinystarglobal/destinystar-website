# Translation Guide

## Overview
The website supports 25 European languages with a comprehensive translation system.

## Translation Structure

All translations are located in `lib/i18n/content.ts`. The structure follows this pattern:

```typescript
{
  en: {
    nav: { ... },
    hero: { ... },
    services: { ... },
    about: { ... },
    form: { ... },
    sectors: {
      healthcare: { ... },
      retail: { ... },
      // ... all 20 sectors
      modal: { ... }
    }
  },
  fr: { ... }, // French
  de: { ... }, // German
  // ... all other languages
}
```

## Adding Translations

### For Each Sector:
Each sector needs:
- `title`: Sector name
- `description`: Short description
- `benefits`: Array of 4 benefit strings
- `overview`: Detailed overview paragraph
- `solutions`: Array of 8 solution strings
- `features`: Array of 12 feature strings
- `results`: Array of 6 result strings

### Current Status:
- ✅ English: Complete structure with 6 sectors (Healthcare, Retail, Education, Restaurants, Real Estate, Professional Services)
- ✅ French: Complete translations for all main sections + Healthcare sector
- ⏳ Remaining sectors: Follow the same pattern as existing sectors
- ⏳ Other languages: Structure in place, use English as fallback

## How to Use Translations in Components

```typescript
import { useLanguage } from '@/contexts/LanguageContext'

function MyComponent() {
  const { t } = useLanguage()
  
  return <h1>{t.hero.headline1}</h1>
}
```

## Language Fallback
The system automatically falls back to English for any missing translations, ensuring the site always displays content.

## Remaining Work
1. Add remaining 14 sectors to English
2. Add full translations for major languages (German, Spanish, Italian, Portuguese, Dutch, Polish)
3. Update all components to use `t` instead of hardcoded strings
4. Add remaining sector translations to all languages


