# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Communication Preference
**IMPORTANT**: The user prefers to communicate in Chinese (中文). Please use Chinese for all responses and interactions unless specifically asked to use English.

## Development Commands

### Core Development
- `npm run dev` - Start development server at http://localhost:3000
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

### Docker Commands
- `npm run docker` - Full Docker workflow: build → postbuild → create-docker-image → save-docker-image
- `npm run create-docker-image` - Build Docker image named 'landing-page-boilerplate'
- `npm run save-docker-image` - Save Docker image as tar file

## Project Architecture

This is a Next.js 14 landing page boilerplate with internationalization support and a component-based architecture.

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Styling**: TailwindCSS + shadcn/ui components
- **Internationalization**: Custom i18n implementation supporting multiple locales
- **Analytics**: Google Analytics, Baidu Analytics, Vercel Analytics
- **Icons**: Iconify React, React Icons, Lucide React
- **Animation**: Framer Motion, React Rough Notation

### Key Directories

**`/app`** - Next.js App Router structure
- `[lang]/` - Dynamic locale routing
- `layout.tsx` - Root layout with theme provider, header, footer
- Analytics components (GoogleAnalytics.tsx, BaiDuAnalytics.tsx)

**`/components`** - Reusable UI components
- `header/` - Navigation and header components
- `footer/` - Footer components with links and branding
- `home/` - Landing page specific sections
- `icons/` - Custom icon components
- `ui/` - shadcn/ui components
- Root level: utility components (ThemeProvider, ScrollingBanner, etc.)

**`/config`** - Configuration files
- `site.ts` - Main site configuration (metadata, links, branding)
- `feature.ts`, `faqs.ts`, `testimonials.ts`, etc. - Content configuration

**`/lib`** - Utility functions
- `i18n.ts` - Internationalization logic and locale handling
- `utils.ts` - Common utilities (cn function for class merging)
- `metaScraper.ts` - Metadata scraping functionality

**`/locales`** - Translation files (JSON format for each language)

**`/types`** - TypeScript type definitions

### Internationalization Architecture

The project uses a custom i18n implementation:
- Supported locales: en, zh, ja, ar, es, ru with variants
- Dynamic routing via `[lang]` directory
- Middleware handles locale detection and redirects
- Translation files in `/locales` directory
- `getDictionary()` function for loading translations

### Configuration System

Central configuration in `/config/site.ts`:
- Site metadata and SEO settings
- Social media links (header and footer)
- Theme configuration
- Open Graph and Twitter metadata

Content is modularized in separate config files:
- Features, FAQs, testimonials, pricing tiers
- Logos and showcase items

### Environment Setup

1. Copy `.env.example` to `.env` and configure:
   - Analytics IDs
   - Site URLs
   - Any API keys

2. Key files to customize:
   - `config/site.ts` - Site information and branding
   - `public/` - Logo and favicon files
   - `app/sitemap.ts` - Sitemap configuration
   - `public/robots.txt` - SEO configuration

### Component Patterns

- Uses shadcn/ui for base components
- Custom theming with next-themes
- Framer Motion for animations
- Icon components from multiple libraries
- Responsive design with TailwindCSS

### Analytics Integration

- Google Analytics (production only)
- Baidu Analytics (production only)
- Vercel Analytics (always enabled)
- Analytics components conditionally loaded based on NODE_ENV