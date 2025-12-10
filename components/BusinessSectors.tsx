'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Stethoscope, 
  ShoppingBag, 
  GraduationCap, 
  UtensilsCrossed, 
  Home, 
  Briefcase,
  Car,
  Dumbbell,
  Palette,
  Music,
  Camera,
  Plane,
  Heart,
  Building2,
  Wrench,
  TreePine,
  Shirt,
  Coffee,
  BookOpen,
  Gamepad2,
  Sparkles
} from 'lucide-react'
import SectorModal from './SectorModal'
import { useLanguage } from '@/contexts/LanguageContext'

// Sector mapping to translation keys
const sectorKeyMap: Record<string, keyof typeof import('@/lib/i18n/content').translations.en.sectors> = {
  'Healthcare': 'healthcare',
  'Retail & E-commerce': 'retail',
  'Education': 'education',
  'Restaurants & Food': 'restaurants',
  'Real Estate': 'realEstate',
  'Professional Services': 'professionalServices',
  'Automotive': 'automotive',
  'Fitness & Wellness': 'fitness',
  'Creative Agencies': 'creativeAgencies',
  'Entertainment': 'entertainment',
  'Photography & Media': 'photography',
  'Travel & Tourism': 'travel',
  'Beauty & Spa': 'beauty',
  'Construction & Architecture': 'construction',
  'Home Services': 'homeServices',
  'Landscaping & Gardening': 'landscaping',
  'Fashion & Apparel': 'fashion',
  'Cafes & Coffee Shops': 'cafes',
  'Publishing & Media': 'publishing',
  'Gaming & Tech': 'gaming',
}

const sectors = [
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'Reach patients 24/7, provide telemedicine services, and build trust through professional online presence.',
    benefits: ['Patient appointment booking', 'Telemedicine platforms', 'Health information access', 'Brand credibility'],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    detailedInfo: {
      overview: 'In today\'s digital age, healthcare providers need a strong online presence to reach patients, provide telemedicine services, and build trust. We create comprehensive healthcare websites that prioritize patient experience, HIPAA compliance, and seamless appointment management.',
      solutions: [
        'Patient portal with secure login and medical records access',
        'Online appointment scheduling system with calendar integration',
        'Telemedicine platform with video consultation capabilities',
        'HIPAA-compliant forms and secure data handling',
        'Doctor profiles and specialty pages',
        'Health blog with SEO-optimized medical content',
        'Prescription refill requests and medication reminders',
        'Insurance verification and billing integration'
      ],
      features: [
        'Patient Portal',
        'Appointment Booking',
        'Telemedicine',
        'HIPAA Compliance',
        'Medical Records',
        'Prescription Management',
        'Insurance Integration',
        'Health Blog',
        'Doctor Profiles',
        'Emergency Contact',
        'Test Results Portal',
        'Billing System'
      ],
      results: [
        'Increased patient bookings through 24/7 online scheduling',
        'Improved patient engagement with accessible health information',
        'Reduced administrative workload with automated systems',
        'Enhanced brand credibility with professional online presence',
        'Better patient retention through convenient digital services',
        'Expanded reach to new patients through SEO and digital marketing'
      ]
    }
  },
  {
    icon: ShoppingBag,
    title: 'Retail & E-commerce',
    description: 'Expand beyond physical stores, reach global customers, and operate 24/7 with online shopping platforms.',
    benefits: ['24/7 online store', 'Global reach', 'Inventory management', 'Customer analytics'],
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    detailedInfo: {
      overview: 'Transform your retail business with a powerful e-commerce platform that reaches customers worldwide. We build online stores that convert visitors into customers with seamless shopping experiences, secure payment processing, and comprehensive inventory management.',
      solutions: [
        'Full-featured online store with product catalogs and categories',
        'Shopping cart and checkout system with multiple payment options',
        'Inventory management with real-time stock tracking',
        'Customer accounts with order history and wishlists',
        'Product reviews and ratings system',
        'Advanced search and filtering capabilities',
        'Shipping calculator and order tracking',
        'Mobile-responsive design for shopping on any device'
      ],
      features: [
        'Product Catalog',
        'Shopping Cart',
        'Payment Gateway',
        'Inventory Management',
        'Order Tracking',
        'Customer Accounts',
        'Product Reviews',
        'Wishlist',
        'Search & Filters',
        'Shipping Calculator',
        'Discount Codes',
        'Multi-currency Support'
      ],
      results: [
        '24/7 sales capability reaching customers globally',
        'Increased revenue through expanded market reach',
        'Reduced overhead costs compared to physical stores',
        'Better customer insights through analytics and data',
        'Improved customer experience with convenient shopping',
        'Scalable platform that grows with your business'
      ]
    }
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Offer online courses, manage student enrollment, and provide accessible learning resources.',
    benefits: ['Online learning platforms', 'Student management', 'Course catalogs', 'Resource libraries'],
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    detailedInfo: {
      overview: 'Modern education requires digital platforms that engage students and simplify administration. We create comprehensive educational websites with learning management systems, course catalogs, and student portals that enhance the learning experience.',
      solutions: [
        'Learning Management System (LMS) with course content delivery',
        'Student enrollment and registration system',
        'Online course catalog with search and filtering',
        'Assignment submission and grading portal',
        'Video lecture hosting and streaming',
        'Discussion forums and student collaboration tools',
        'Progress tracking and certificate generation',
        'Parent portal for K-12 institutions'
      ],
      features: [
        'Course Management',
        'Student Portal',
        'Video Lectures',
        'Assignments',
        'Gradebook',
        'Discussion Forums',
        'Resource Library',
        'Certificates',
        'Parent Portal',
        'Calendar & Events',
        'Announcements',
        'Progress Tracking'
      ],
      results: [
        'Increased student enrollment through accessible online courses',
        'Improved learning outcomes with interactive digital content',
        'Reduced administrative burden with automated systems',
        'Better student engagement through modern learning tools',
        'Expanded reach to students beyond geographic limitations',
        'Enhanced institutional reputation with professional platform'
      ]
    }
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurants & Food',
    description: 'Enable online ordering, delivery integration, and showcase menus to attract more customers.',
    benefits: ['Online ordering', 'Menu display', 'Reservation systems', 'Customer reviews'],
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    detailedInfo: {
      overview: 'Help restaurants thrive in the digital age with online ordering, reservation systems, and beautiful menu displays. We create food service websites that drive orders, showcase your cuisine, and build customer loyalty.',
      solutions: [
        'Online ordering system with cart and checkout',
        'Menu display with high-quality food photography',
        'Table reservation system with calendar booking',
        'Integration with delivery platforms (Uber Eats, DoorDash)',
        'Loyalty program and rewards system',
        'Customer reviews and ratings',
        'Event booking for private dining',
        'Catering order management'
      ],
      features: [
        'Online Ordering',
        'Menu Display',
        'Reservations',
        'Delivery Integration',
        'Loyalty Program',
        'Reviews & Ratings',
        'Event Booking',
        'Catering Orders',
        'Food Photography',
        'Nutritional Info',
        'Allergen Warnings',
        'Gift Cards'
      ],
      results: [
        'Increased orders through convenient online ordering',
        'Better table management with reservation system',
        'Improved customer retention with loyalty programs',
        'Expanded reach through delivery platform integration',
        'Enhanced brand image with professional food photography',
        'Higher customer satisfaction with easy-to-use platform'
      ]
    }
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Showcase properties with virtual tours, manage listings, and connect with potential buyers.',
    benefits: ['Property listings', 'Virtual tours', 'Lead generation', 'Agent portfolios'],
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    detailedInfo: {
      overview: 'Sell properties faster with immersive virtual tours, comprehensive listings, and lead capture systems. We build real estate websites that showcase properties beautifully and connect agents with qualified buyers.',
      solutions: [
        'Property listing database with advanced search and filters',
        'Virtual tour integration (360° views, video tours)',
        'Lead capture forms and CRM integration',
        'Agent profiles and contact systems',
        'Mortgage calculator and financing tools',
        'Neighborhood information and school ratings',
        'Open house scheduling and RSVP',
        'Property comparison tools'
      ],
      features: [
        'Property Listings',
        'Virtual Tours',
        'Advanced Search',
        'Lead Capture',
        'Agent Profiles',
        'Mortgage Calculator',
        'Neighborhood Info',
        'Open House Calendar',
        'Property Alerts',
        'Favorites',
        'Map Integration',
        'Financing Tools'
      ],
      results: [
        'Faster property sales through better online visibility',
        'More qualified leads with targeted marketing',
        'Improved agent productivity with automated systems',
        'Better client experience with virtual tours',
        'Increased brand credibility with professional platform',
        'Higher conversion rates with optimized user journey'
      ]
    }
  },
  {
    icon: Briefcase,
    title: 'Professional Services',
    description: 'Build credibility, showcase expertise, and attract clients through a professional online presence.',
    benefits: ['Service portfolios', 'Client testimonials', 'Case studies', 'Consultation booking'],
    color: 'from-slate-500 to-gray-500',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/30',
    detailedInfo: {
      overview: 'Establish authority and attract high-value clients with a professional website that showcases your expertise. We create service-focused websites that build trust, demonstrate value, and convert visitors into clients.',
      solutions: [
        'Service portfolio with detailed descriptions',
        'Case studies and success stories',
        'Client testimonials and reviews',
        'Consultation booking system',
        'Team member profiles and expertise',
        'Resource library (whitepapers, guides)',
        'Blog for thought leadership',
        'Contact forms and inquiry management'
      ],
      features: [
        'Service Pages',
        'Case Studies',
        'Testimonials',
        'Team Profiles',
        'Consultation Booking',
        'Resource Library',
        'Blog',
        'Contact Forms',
        'Client Portal',
        'Project Showcase',
        'Pricing Calculator',
        'FAQ Section'
      ],
      results: [
        'Increased client inquiries through professional presence',
        'Better qualified leads with clear service descriptions',
        'Enhanced credibility with case studies and testimonials',
        'Improved conversion rates with optimized user experience',
        'Stronger brand positioning in competitive markets',
        'Better client relationships with transparent communication'
      ]
    }
  },
  {
    icon: Car,
    title: 'Automotive',
    description: 'Display inventory, schedule test drives, and provide service booking for customers.',
    benefits: ['Vehicle inventory', 'Service scheduling', 'Financing calculators', 'Test drive booking'],
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    detailedInfo: {
      overview: 'Drive more sales and service appointments with a comprehensive automotive website. We build dealership and service center websites that showcase inventory, enable online scheduling, and provide financing tools.',
      solutions: [
        'Vehicle inventory with detailed specifications and photos',
        'Test drive scheduling system',
        'Service appointment booking',
        'Financing calculator and application',
        'Trade-in value estimator',
        'Parts and accessories e-commerce',
        'Service history tracking for customers',
        'Special offers and promotions display'
      ],
      features: [
        'Vehicle Inventory',
        'Test Drive Booking',
        'Service Scheduling',
        'Financing Calculator',
        'Trade-in Estimator',
        'Parts Store',
        'Service History',
        'Special Offers',
        'Vehicle Comparison',
        'Payment Calculator',
        'Service Reminders',
        'Customer Portal'
      ],
      results: [
        'Increased vehicle sales through better online visibility',
        'More service appointments with convenient booking',
        'Better lead quality with financing pre-qualification',
        'Improved customer retention with service reminders',
        'Higher conversion rates with streamlined process',
        'Enhanced customer experience with self-service options'
      ]
    }
  },
  {
    icon: Dumbbell,
    title: 'Fitness & Wellness',
    description: 'Offer class schedules, membership management, and online training programs.',
    benefits: ['Class schedules', 'Membership portals', 'Online training', 'Progress tracking'],
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    detailedInfo: {
      overview: 'Build a thriving fitness community with a website that manages memberships, schedules classes, and delivers online training. We create fitness websites that engage members and drive retention.',
      solutions: [
        'Class schedule with booking system',
        'Membership portal with account management',
        'Online training programs and video content',
        'Progress tracking and fitness goals',
        'Personal trainer profiles and booking',
        'Nutrition plans and meal tracking',
        'Community features and social engagement',
        'Mobile app integration for on-the-go access'
      ],
      features: [
        'Class Scheduling',
        'Membership Portal',
        'Online Training',
        'Progress Tracking',
        'Trainer Profiles',
        'Nutrition Plans',
        'Community Forum',
        'Mobile App',
        'Workout Library',
        'Goal Setting',
        'Payment Processing',
        'Event Calendar'
      ],
      results: [
        'Increased membership sign-ups through online presence',
        'Better member retention with engagement tools',
        'Reduced no-shows with easy class booking',
        'Expanded reach with online training programs',
        'Improved member satisfaction with convenient access',
        'Higher revenue through additional service offerings'
      ]
    }
  },
  {
    icon: Palette,
    title: 'Creative Agencies',
    description: 'Showcase portfolios, attract clients, and demonstrate creative capabilities.',
    benefits: ['Portfolio galleries', 'Project showcases', 'Client testimonials', 'Service packages'],
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    detailedInfo: {
      overview: 'Showcase your creative work and attract dream clients with a stunning portfolio website. We build agency websites that highlight your best work, tell your story, and convert visitors into clients.',
      solutions: [
        'Portfolio gallery with project showcases',
        'Case studies with detailed process documentation',
        'Client testimonials and success stories',
        'Service packages and pricing',
        'Team member profiles and expertise',
        'Blog for creative insights and trends',
        'Contact forms and project inquiry system',
        'Awards and recognition display'
      ],
      features: [
        'Portfolio Gallery',
        'Case Studies',
        'Client Testimonials',
        'Service Packages',
        'Team Profiles',
        'Creative Blog',
        'Project Inquiry',
        'Awards Showcase',
        'Process Documentation',
        'Client Portal',
        'Video Showreels',
        'Interactive Demos'
      ],
      results: [
        'More client inquiries through impressive portfolio',
        'Better project fit with clear service descriptions',
        'Higher project values with demonstrated expertise',
        'Enhanced brand reputation with professional presence',
        'Improved client relationships with transparent process',
        'Increased referrals through satisfied client showcase'
      ]
    }
  },
  {
    icon: Music,
    title: 'Entertainment',
    description: 'Promote events, sell tickets, and engage with fans through interactive platforms.',
    benefits: ['Event promotion', 'Ticket sales', 'Fan engagement', 'Content streaming'],
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-500/10',
    borderColor: 'border-violet-500/30',
    detailedInfo: {
      overview: 'Connect with fans and grow your audience with an entertainment website that promotes events, sells tickets, and delivers content. We create platforms that engage audiences and drive ticket sales.',
      solutions: [
        'Event calendar with detailed information',
        'Ticket sales and e-commerce integration',
        'Fan community and social features',
        'Content streaming and media library',
        'Merchandise store integration',
        'Newsletter and fan communication',
        'Artist/band profiles and bios',
        'Tour dates and venue information'
      ],
      features: [
        'Event Calendar',
        'Ticket Sales',
        'Fan Community',
        'Content Streaming',
        'Merchandise Store',
        'Newsletter',
        'Artist Profiles',
        'Tour Dates',
        'Media Gallery',
        'Fan Forums',
        'Live Streaming',
        'Social Integration'
      ],
      results: [
        'Increased ticket sales through online promotion',
        'Better fan engagement with community features',
        'Expanded reach with content streaming',
        'Higher merchandise revenue with integrated store',
        'Improved fan retention with regular communication',
        'Enhanced brand presence with professional platform'
      ]
    }
  },
  {
    icon: Camera,
    title: 'Photography & Media',
    description: 'Display portfolios, book sessions, and sell digital products online.',
    benefits: ['Portfolio galleries', 'Session booking', 'Digital product sales', 'Client galleries'],
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    detailedInfo: {
      overview: 'Showcase your photography work and streamline your business with a professional portfolio website. We build photography sites that display your best work, enable session booking, and sell digital products.',
      solutions: [
        'Portfolio gallery with stunning image displays',
        'Session booking and calendar system',
        'Client gallery with password protection',
        'Digital product sales (prints, downloads)',
        'Pricing packages and service information',
        'Blog for behind-the-scenes content',
        'Contact forms and inquiry management',
        'Social media integration for sharing'
      ],
      features: [
        'Portfolio Gallery',
        'Session Booking',
        'Client Galleries',
        'Digital Store',
        'Pricing Packages',
        'Photography Blog',
        'Contact Forms',
        'Social Sharing',
        'Image Protection',
        'Print Ordering',
        'Testimonials',
        'FAQ Section'
      ],
      results: [
        'More booking inquiries through impressive portfolio',
        'Higher sales with convenient digital product store',
        'Better client experience with gallery access',
        'Improved workflow with automated booking',
        'Enhanced brand presence with professional showcase',
        'Increased referrals through satisfied client galleries'
      ]
    }
  },
  {
    icon: Plane,
    title: 'Travel & Tourism',
    description: 'Showcase destinations, enable bookings, and provide travel information.',
    benefits: ['Destination showcases', 'Booking systems', 'Travel guides', 'Package deals'],
    color: 'from-sky-500 to-blue-500',
    bgColor: 'bg-sky-500/10',
    borderColor: 'border-sky-500/30',
    detailedInfo: {
      overview: 'Inspire travelers and drive bookings with a beautiful travel website. We create tourism platforms that showcase destinations, enable easy bookings, and provide valuable travel information.',
      solutions: [
        'Destination pages with stunning photography',
        'Tour and package booking system',
        'Travel guides and itinerary planning',
        'Hotel and accommodation listings',
        'Customer reviews and ratings',
        'Travel blog with tips and stories',
        'Weather information and travel alerts',
        'Multi-language support for international travelers'
      ],
      features: [
        'Destination Showcases',
        'Booking System',
        'Travel Guides',
        'Hotel Listings',
        'Reviews & Ratings',
        'Travel Blog',
        'Itinerary Planner',
        'Weather Info',
        'Multi-language',
        'Package Deals',
        'Photo Galleries',
        'Travel Alerts'
      ],
      results: [
        'Increased bookings through inspiring destination content',
        'Better customer experience with easy booking process',
        'Higher package sales with attractive presentations',
        'Improved SEO ranking with valuable travel content',
        'Enhanced brand reputation with professional platform',
        'Better customer retention with helpful travel resources'
      ]
    }
  },
  {
    icon: Heart,
    title: 'Beauty & Spa',
    description: 'Book appointments, showcase services, and build a loyal customer base.',
    benefits: ['Appointment booking', 'Service menus', 'Gift cards', 'Loyalty programs'],
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
    detailedInfo: {
      overview: 'Grow your beauty and spa business with a website that makes booking easy and showcases your services beautifully. We create beauty websites that attract clients and build loyalty.',
      solutions: [
        'Appointment booking system with calendar integration',
        'Service menu with detailed descriptions and pricing',
        'Gift card purchase and redemption',
        'Loyalty program and rewards system',
        'Before/after gallery showcase',
        'Staff profiles and expertise',
        'Product sales and e-commerce',
        'Special offers and promotions'
      ],
      features: [
        'Appointment Booking',
        'Service Menu',
        'Gift Cards',
        'Loyalty Program',
        'Before/After Gallery',
        'Staff Profiles',
        'Product Store',
        'Special Offers',
        'Client Portal',
        'Review System',
        'Package Deals',
        'Newsletter'
      ],
      results: [
        'More appointments through convenient online booking',
        'Higher service sales with attractive presentations',
        'Better client retention with loyalty programs',
        'Increased gift card sales with easy purchase',
        'Improved brand image with professional showcase',
        'Enhanced customer satisfaction with self-service options'
      ]
    }
  },
  {
    icon: Building2,
    title: 'Construction & Architecture',
    description: 'Showcase projects, attract clients, and demonstrate expertise in design and construction.',
    benefits: ['Project galleries', 'Service portfolios', 'Client testimonials', 'Quote requests'],
    color: 'from-stone-500 to-gray-500',
    bgColor: 'bg-stone-500/10',
    borderColor: 'border-stone-500/30',
    detailedInfo: {
      overview: 'Win more projects with a professional website that showcases your construction and architecture expertise. We build industry-specific sites that highlight completed projects and attract new clients.',
      solutions: [
        'Project gallery with before/after photos',
        'Service portfolio with detailed descriptions',
        'Client testimonials and case studies',
        'Quote request and inquiry system',
        'Team profiles and certifications',
        'Project timeline and progress updates',
        'Blog with industry insights',
        'Contact forms and consultation booking'
      ],
      features: [
        'Project Gallery',
        'Service Portfolio',
        'Client Testimonials',
        'Quote Requests',
        'Team Profiles',
        'Project Updates',
        'Industry Blog',
        'Consultation Booking',
        'Certifications',
        'Process Documentation',
        '3D Renderings',
        'Contact Forms'
      ],
      results: [
        'More project inquiries through impressive showcase',
        'Better qualified leads with clear service descriptions',
        'Higher project values with demonstrated expertise',
        'Enhanced credibility with certifications and testimonials',
        'Improved client communication with project updates',
        'Increased referrals through satisfied client showcase'
      ]
    }
  },
  {
    icon: Wrench,
    title: 'Home Services',
    description: 'Accept service requests, showcase expertise, and manage customer relationships.',
    benefits: ['Service booking', 'Service areas', 'Customer reviews', 'Emergency contact'],
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-500/10',
    borderColor: 'border-teal-500/30',
    detailedInfo: {
      overview: 'Grow your home services business with a website that makes it easy for customers to book services and learn about your expertise. We create service-focused sites that drive bookings and build trust.',
      solutions: [
        'Service request and booking system',
        'Service area coverage map',
        'Customer reviews and ratings',
        'Emergency contact and availability',
        'Service descriptions with pricing',
        'Before/after project galleries',
        'Licensing and certification display',
        'FAQ section addressing common questions'
      ],
      features: [
        'Service Booking',
        'Service Areas',
        'Customer Reviews',
        'Emergency Contact',
        'Service Descriptions',
        'Project Gallery',
        'Licensing Info',
        'FAQ Section',
        'Online Estimates',
        'Payment Processing',
        'Service History',
        'Customer Portal'
      ],
      results: [
        'More service bookings through convenient online system',
        'Better lead quality with service area targeting',
        'Higher conversion rates with customer reviews',
        'Improved customer trust with certifications display',
        'Enhanced brand reputation with professional presence',
        'Increased repeat business with customer portal'
      ]
    }
  },
  {
    icon: TreePine,
    title: 'Landscaping & Gardening',
    description: 'Showcase work, accept project inquiries, and provide seasonal service information.',
    benefits: ['Project galleries', 'Service packages', 'Seasonal tips', 'Quote requests'],
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    detailedInfo: {
      overview: 'Transform your landscaping business with a website that showcases your beautiful work and makes it easy for clients to request quotes. We create garden and landscaping sites that inspire and convert.',
      solutions: [
        'Project gallery with stunning before/after photos',
        'Service packages (design, installation, maintenance)',
        'Seasonal tips and gardening blog',
        'Quote request and consultation booking',
        'Plant and material information',
        'Seasonal service scheduling',
        'Customer testimonials and reviews',
        'Maintenance program information'
      ],
      features: [
        'Project Gallery',
        'Service Packages',
        'Seasonal Tips',
        'Quote Requests',
        'Plant Database',
        'Seasonal Scheduling',
        'Customer Reviews',
        'Maintenance Programs',
        'Design Portfolio',
        'Consultation Booking',
        'Garden Blog',
        'Contact Forms'
      ],
      results: [
        'More project inquiries through impressive gallery',
        'Higher service sales with attractive packages',
        'Better customer education with seasonal tips',
        'Improved lead quality with consultation booking',
        'Enhanced brand reputation with professional showcase',
        'Increased seasonal bookings with scheduling system'
      ]
    }
  },
  {
    icon: Shirt,
    title: 'Fashion & Apparel',
    description: 'Sell products online, showcase collections, and build brand identity.',
    benefits: ['Online store', 'Lookbooks', 'Size guides', 'Style inspiration'],
    color: 'from-fuchsia-500 to-pink-500',
    bgColor: 'bg-fuchsia-500/10',
    borderColor: 'border-fuchsia-500/30',
    detailedInfo: {
      overview: 'Build a fashion brand that stands out with a stunning e-commerce website. We create fashion platforms that showcase your collections beautifully, drive sales, and build brand loyalty.',
      solutions: [
        'E-commerce store with product catalog',
        'Lookbook and collection showcases',
        'Size guides and fit information',
        'Style inspiration and outfit ideas',
        'Customer accounts with order history',
        'Wishlist and favorites functionality',
        'Product reviews and ratings',
        'Blog with fashion trends and styling tips'
      ],
      features: [
        'E-commerce Store',
        'Lookbooks',
        'Size Guides',
        'Style Inspiration',
        'Customer Accounts',
        'Wishlist',
        'Product Reviews',
        'Fashion Blog',
        'Collection Showcases',
        'Outfit Builder',
        'Social Sharing',
        'Mobile Shopping'
      ],
      results: [
        'Increased sales through beautiful product presentation',
        'Better customer experience with size guides',
        'Higher average order value with outfit suggestions',
        'Improved brand loyalty with style inspiration',
        'Enhanced brand identity with professional platform',
        'Expanded reach with mobile-optimized shopping'
      ]
    }
  },
  {
    icon: Coffee,
    title: 'Cafes & Coffee Shops',
    description: 'Display menus, accept orders, and build a community around your brand.',
    benefits: ['Menu display', 'Online ordering', 'Loyalty programs', 'Event promotion'],
    color: 'from-amber-600 to-orange-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    detailedInfo: {
      overview: 'Create a digital presence that reflects the warmth of your cafe. We build coffee shop websites that showcase your menu, enable online ordering, and build a community around your brand.',
      solutions: [
        'Menu display with high-quality food photography',
        'Online ordering and pickup scheduling',
        'Loyalty program and rewards system',
        'Event calendar and private booking',
        'Coffee subscription service',
        'Gift card purchase and redemption',
        'Customer reviews and ratings',
        'Blog with coffee culture and brewing tips'
      ],
      features: [
        'Menu Display',
        'Online Ordering',
        'Loyalty Program',
        'Event Calendar',
        'Coffee Subscription',
        'Gift Cards',
        'Customer Reviews',
        'Coffee Blog',
        'Pickup Scheduling',
        'Private Booking',
        'Newsletter',
        'Social Integration'
      ],
      results: [
        'Increased orders through convenient online system',
        'Better customer retention with loyalty programs',
        'Higher revenue with subscription services',
        'Improved community engagement with events',
        'Enhanced brand image with professional presence',
        'Increased gift card sales with easy purchase'
      ]
    }
  },
  {
    icon: BookOpen,
    title: 'Publishing & Media',
    description: 'Sell books, showcase content, and engage with readers through digital platforms.',
    benefits: ['Content showcases', 'E-book sales', 'Author profiles', 'Reader engagement'],
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    detailedInfo: {
      overview: 'Reach readers and sell content with a professional publishing website. We create media platforms that showcase your books, enable e-commerce, and build a community of readers.',
      solutions: [
        'Book catalog with detailed descriptions',
        'E-book and physical book sales',
        'Author profiles and biographies',
        'Reader reviews and ratings',
        'Blog with writing tips and industry news',
        'Newsletter subscription and updates',
        'Event calendar for book signings',
        'Sample chapters and previews'
      ],
      features: [
        'Book Catalog',
        'E-commerce Store',
        'Author Profiles',
        'Reader Reviews',
        'Publishing Blog',
        'Newsletter',
        'Event Calendar',
        'Sample Chapters',
        'Reading Lists',
        'Author Interviews',
        'Book Recommendations',
        'Social Sharing'
      ],
      results: [
        'Increased book sales through online store',
        'Better reader engagement with content previews',
        'Higher author visibility with professional profiles',
        'Improved community building with reviews',
        'Enhanced brand presence with industry content',
        'Increased event attendance with calendar integration'
      ]
    }
  },
  {
    icon: Gamepad2,
    title: 'Gaming & Tech',
    description: 'Showcase games, build communities, and provide download platforms.',
    benefits: ['Game showcases', 'Community forums', 'Download platforms', 'Developer portfolios'],
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    detailedInfo: {
      overview: 'Build a thriving gaming community with a website that showcases your games, enables downloads, and fosters engagement. We create gaming platforms that attract players and build loyalty.',
      solutions: [
        'Game showcase with trailers and screenshots',
        'Download platform and distribution',
        'Community forums and discussion boards',
        'Developer blogs and updates',
        'User accounts and profiles',
        'Achievement and leaderboard systems',
        'Merchandise store integration',
        'News and patch notes'
      ],
      features: [
        'Game Showcases',
        'Download Platform',
        'Community Forums',
        'Developer Blog',
        'User Accounts',
        'Achievements',
        'Leaderboards',
        'Merchandise Store',
        'Patch Notes',
        'Game Reviews',
        'Social Integration',
        'News Updates'
      ],
      results: [
        'Increased game downloads through professional showcase',
        'Better community engagement with forums',
        'Higher user retention with achievement systems',
        'Improved developer visibility with blogs',
        'Enhanced brand presence with regular updates',
        'Increased merchandise sales with integrated store'
      ]
    }
  },
]

export default function BusinessSectors() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedSector, setSelectedSector] = useState<typeof sectors[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])

  const handleSectorClick = (sector: typeof sectors[0]) => {
    // Get translation key for this sector
    const sectorKey = sectorKeyMap[sector.title]
    if (sectorKey && t.sectors[sectorKey] && typeof t.sectors[sectorKey] === 'object' && 'title' in t.sectors[sectorKey]) {
      // Create translated sector object
      const sectorTranslation = t.sectors[sectorKey] as typeof t.sectors.healthcare
      const translatedSector = {
        ...sector,
        title: sectorTranslation.title,
        description: sectorTranslation.description,
        benefits: sectorTranslation.benefits,
        detailedInfo: {
          overview: sectorTranslation.overview,
          solutions: sectorTranslation.solutions,
          features: sectorTranslation.features,
          results: sectorTranslation.results,
        },
      }
      setSelectedSector(translatedSector)
    } else {
      setSelectedSector(sector)
    }
    setIsModalOpen(true)
  }

  return (
    <>
      <motion.section
        ref={ref}
        id="sectors"
        className="relative py-20 md:py-28 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
        style={{ opacity }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            style={{ 
              y,
              backgroundImage: `radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                                radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)`,
            }}
            className="absolute inset-0"
          />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }} />
        </div>

        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          animate={{ x: ['-10px', '0px', '10px', '0px', '-10px'] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="text-6xl md:text-8xl font-black text-white mb-6">
              {t.sectors.title}
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {t.sectors.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => handleSectorClick(sector)}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative cursor-pointer"
              >
                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${sector.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                  animate={{
                    opacity: hoveredIndex === index ? 0.3 : 0,
                  }}
                />

                <div className={`relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border ${sector.borderColor} h-full transition-all duration-500 group-hover:border-opacity-100`}>
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${sector.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <sector.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-secondary-400 group-hover:bg-clip-text transition-all duration-300">
                    {(() => {
                      const sectorKey = sectorKeyMap[sector.title]
                      if (sectorKey && t.sectors[sectorKey] && typeof t.sectors[sectorKey] === 'object' && 'title' in t.sectors[sectorKey]) {
                        return (t.sectors[sectorKey] as typeof t.sectors.healthcare).title
                      }
                      return sector.title
                    })()}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {(() => {
                      const sectorKey = sectorKeyMap[sector.title]
                      if (sectorKey && t.sectors[sectorKey] && typeof t.sectors[sectorKey] === 'object' && 'description' in t.sectors[sectorKey]) {
                        return (t.sectors[sectorKey] as typeof t.sectors.healthcare).description
                      }
                      return sector.description
                    })()}
                  </p>

                  {/* Benefits List */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredIndex === index ? 'auto' : 0,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 pt-4 border-t border-gray-800">
                      {(() => {
                        const sectorKey = sectorKeyMap[sector.title]
                        let benefits: string[] = sector.benefits
                        if (sectorKey && t.sectors[sectorKey] && typeof t.sectors[sectorKey] === 'object' && 'benefits' in t.sectors[sectorKey]) {
                          benefits = (t.sectors[sectorKey] as typeof t.sectors.healthcare).benefits
                        }
                        return benefits.map((benefit: string, benefitIndex: number) => (
                          <motion.div
                            key={benefitIndex}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{
                              x: hoveredIndex === index ? 0 : -10,
                              opacity: hoveredIndex === index ? 1 : 0,
                            }}
                            transition={{ delay: benefitIndex * 0.05 }}
                            className="flex items-center gap-2 text-sm text-gray-300"
                          >
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${sector.color}`} />
                            <span>{benefit}</span>
                          </motion.div>
                        ))
                      })()}
                    </div>
                  </motion.div>

                  {/* Click Indicator */}
                  <motion.div
                    className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{
                      scale: hoveredIndex === index ? [1, 1.2, 1] : 1,
                    }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    <div className="text-xs text-gray-400 font-medium">{t.sectors.modal.clickForDetails}</div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center"
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4">
                  {t.sectors.modal.ctaTitle}
                </h3>
                <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                  {t.sectors.modal.ctaDescription}
                </p>
                <motion.button
                  onClick={() => {
                    const element = document.getElementById('contact')
                    if (element) element.scrollIntoView({ behavior: 'smooth' })
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:shadow-primary-500/50 transition-all duration-300"
                >
                  {t.sectors.modal.getStarted}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Modal */}
      <SectorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        sector={selectedSector}
      />
    </>
  )
}
