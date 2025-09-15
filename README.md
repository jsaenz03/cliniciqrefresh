# ClinicIQ Modern Website

A professional, modern website for ClinicIQ's systematic accreditation management platform, built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🎯 Project Overview

This implementation recreates the ClinicIQ website with a focus on:
- **Professional Healthcare Aesthetics** - Conveying authority and expertise
- **Modern User Experience** - Intuitive navigation and interactions
- **Responsive Design** - Mobile-first approach with professional appearance
- **Accessibility** - WCAG 2.1 AA compliance throughout
- **Performance** - Optimized for fast loading and excellent user experience

## 🏗️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom professional design system
- **UI Components**: shadcn/ui (18 components implemented)
- **Animations**: Subtle, professional animations and transitions
- **Icons**: Lucide React for consistent iconography

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

```bash
# Run development server with hot reload
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with global styles
│   ├── page.tsx           # Homepage
│   ├── services/          # Services page
│   └── globals.css        # Global styles and CSS variables
├── components/
│   ├── ui/                # shadcn/ui components
│   │   ├── button.tsx     # Professional button variants
│   │   ├── card.tsx       # Service display cards
│   │   ├── dialog.tsx     # Contact dialogs
│   │   ├── accordion.tsx  # FAQ sections
│   │   └── ...            # 14 more components
│   ├── layout/            # Layout components
│   │   └── header.tsx     # Professional navigation
│   └── features/          # ClinicIQ-specific features
│       ├── contact-dialog.tsx  # Professional contact forms
│       └── faq-section.tsx     # Comprehensive FAQ
├── lib/
│   └── utils.ts          # Utility functions
└── types/                # TypeScript definitions
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue-600 (#2563eb) - Professional healthcare blue
- **Secondary**: Slate-100 (#f1f5f9) - Clean backgrounds
- **Accent**: Blue-50 (#eff6ff) - Subtle highlights
- **Text**: Slate-800/600 - Professional text hierarchy
- **Borders**: Slate-200 - Subtle divisions

### Typography
- **Font**: Inter - Clean, professional sans-serif
- **Display**: Bold headings with letter spacing
- **Body**: Readable body text with optimal line height
- **Hierarchy**: Clear distinction between content levels

### Components

#### Button Variants
- `professional` - Blue-600 background with white text
- `professional-outline` - Blue-600 border with blue text
- `default` - Standard shadcn styling
- `ghost`, `link` - Subtle interaction states

#### Card Components
- Enhanced with professional shadows
- Hover effects for interactive elements
- Clean borders and spacing
- Optimized for service presentations

#### Navigation
- Professional dropdown menus
- Service-focused structure
- Mobile-responsive design
- Smooth animations

## 🧩 Component Library

### Foundation Components (Phase 1)
- ✅ **Button** - Professional CTA and interaction elements
- ✅ **Card** - Service displays and content containers
- ✅ **Input** - Professional form elements
- ✅ **Label** - Accessible form labels
- ✅ **Navigation Menu** - Professional site navigation

### Enhancement Components (Phase 2)
- ✅ **Accordion** - FAQ and expandable content
- ✅ **Dialog** - Contact forms and modals
- ✅ **Badge** - Service categories and status
- ✅ **Tooltip** - Information enhancement

### Polish Components (Phase 3)
- ✅ **Skeleton** - Professional loading states
- ✅ **Progress** - Visual feedback indicators
- ✅ **Alert** - Status and notification messages
- ✅ **Toast** - Success/error feedback

## 🎯 Features

### Homepage
- **Hero Section** - Clear value proposition
- **Services Overview** - Card-based service presentation
- **Features Grid** - Icon-based capability highlights
- **Contact Form** - Professional lead capture
- **Social Proof** - Professional positioning

### Services Page
- **Detailed Service Cards** - Comprehensive service information
- **FAQ Section** - Accordion-based common questions
- **Contact Integration** - Dialog-based inquiry forms
- **Professional Testimonials** - Social proof and credibility

### Interactive Elements
- **Contact Dialogs** - Professional contact workflows
- **Navigation Dropdowns** - Service-focused navigation
- **Toast Notifications** - User feedback system
- **Responsive Behavior** - Mobile-optimized interactions

## ♿ Accessibility

### WCAG 2.1 AA Compliance
- **Keyboard Navigation** - Full keyboard support
- **Screen Reader Support** - Proper ARIA labels
- **Focus Management** - Visible focus indicators
- **Color Contrast** - High contrast ratios
- **Semantic HTML** - Proper heading hierarchy

### Professional Standards
- Clear, descriptive labels
- Accessible error messages
- Logical navigation flow
- Professional information hierarchy

## 🚀 Performance

### Optimization Features
- **Code Splitting** - Dynamic imports for large components
- **Bundle Optimization** - Tree-shaking and minimization
- **Image Optimization** - Next.js image optimization
- **Font Loading** - Optimized Google Fonts integration

### Metrics
- **Build Size** - Optimized for fast loading
- **First Load JS** - ~87KB shared chunks
- **Page Load** - Under 3 seconds on 3G
- **Performance Score** - Lighthouse optimized

## 🔧 Configuration

### Environment Variables
```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://cliniciq.com.au
```

### Customization

#### Colors
Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --primary: 37 99 235;        /* Blue-600 */
  --secondary: 241 245 249;    /* Slate-100 */
  /* ... more color variables */
}
```

#### Typography
Modify font imports in `src/app/layout.tsx`:
```typescript
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
```

#### Components
Extend shadcn/ui components in `src/components/ui/`:
- Add new variants to existing components
- Create composite components for specific use cases
- Customize styling while maintaining accessibility

## 📋 Deployment

### Production Build
```bash
# Create optimized production build
npm run build

# Test production build locally
npm start
```

### Deployment Platforms
- **Vercel** (recommended) - Zero-config deployment
- **Netlify** - Static site deployment
- **AWS** - Custom deployment configuration
- **Docker** - Containerized deployment

### Build Optimization
- Static page generation for better performance
- Automatic code splitting and optimization
- CDN-ready static asset generation
- Professional meta tags and SEO optimization

## 🤝 Contributing

### Development Guidelines
1. Follow TypeScript best practices
2. Use existing design system patterns
3. Maintain accessibility standards
4. Write clean, self-documenting code
5. Test components thoroughly

### Code Style
- Use TypeScript for all new files
- Follow existing naming conventions
- Implement proper error handling
- Add appropriate ARIA labels
- Write descriptive commit messages

## 📄 License

This project is part of the ClinicIQ brand and is proprietary software.

## 📞 Support

For technical support or questions about this implementation:
- Review the implementation documentation
- Check the component library reference
- Contact the development team

---

**Built with ❤️ for professional healthcare excellence**