# DestinyStar Agency Website

A modern, interactive Next.js website for DestinyStar web development agency featuring smooth animations, contemporary UI/UX, and a comprehensive project inquiry form.

## Features

- 🎨 **Modern Design**: Beautiful gradient backgrounds, glassmorphism effects, and smooth animations
- 📱 **Fully Responsive**: Mobile-first design that looks perfect on all devices
- ⚡ **Interactive**: Smooth scroll animations, hover effects, and engaging user interactions
- 📝 **Comprehensive Form**: Detailed project inquiry form with validation
- 🚀 **Performance**: Built with Next.js 14 for optimal performance and SEO

## Technology Stack

- **Next.js 14** (App Router) - React framework with SSR
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern utility-first styling
- **Framer Motion** - Smooth animations and interactions
- **React Hook Form** - Form handling and validation
- **Zod** - Form schema validation
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage with all sections
│   ├── globals.css         # Global styles and Tailwind imports
│   └── api/
│       └── contact/
│           └── route.ts    # API endpoint for form submission
├── components/
│   ├── Hero.tsx            # Hero section with animated text
│   ├── Services.tsx        # Services showcase section
│   ├── Portfolio.tsx       # Portfolio/work examples section
│   ├── About.tsx           # About the agency section
│   ├── ProjectForm.tsx     # Main project inquiry form component
│   ├── FormField.tsx       # Reusable form field component
│   └── Navbar.tsx          # Navigation bar
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Form Features

The project inquiry form collects comprehensive information about the customer's website requirements:

- Contact Information (Name, Email, Phone, Company)
- Project Type (Website, Web App, E-commerce, Landing Page, Other)
- Industry and Target Audience
- Key Features (Multi-select: Responsive Design, SEO, E-commerce, etc.)
- Design Preferences
- Current Website Status
- Timeline and Budget Range
- Project Goals
- Specific Requirements

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- Primary colors: Blue shades
- Secondary colors: Purple shades

### Content

Update component files in the `components/` directory to modify content:
- `Hero.tsx` - Hero section content
- `Services.tsx` - Services offered
- `Portfolio.tsx` - Portfolio projects
- `About.tsx` - About section content

### Form Fields

Modify `components/ProjectForm.tsx` to add, remove, or change form fields.

## API Integration

The form submission endpoint is located at `app/api/contact/route.ts`. Currently, it validates and logs the submission. To integrate with email services or databases:

1. Add your email service (e.g., SendGrid, Resend, Nodemailer)
2. Add database integration (e.g., Prisma, MongoDB)
3. Update the POST handler in `app/api/contact/route.ts`

## Deployment

This project can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS**
- Any platform supporting Next.js

## License

This project is private and proprietary.

## Support

For questions or support, please contact the development team.


