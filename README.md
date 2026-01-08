# Daiengineer Website

A production-ready public company website for Daiengineer, an AI solutions & services company based in the Netherlands. Built with Next.js 14, TypeScript, and TailwindCSS.

## Features

- **Modern Stack**: Next.js 14 App Router, TypeScript, TailwindCSS
- **SEO Optimized**: Automatic sitemap, robots.txt, OpenGraph images, metadata
- **Mobile-First**: Responsive design that works on all devices
- **Accessible**: Semantic HTML, proper contrast, keyboard navigation
- **Stripe-Ready**: All required pages and legal information for business verification
- **Contact Form**: Server action with validation, honeypot spam protection, rate limiting

## Quick Start

### Prerequisites

- Node.js 18+
- npm (or pnpm/yarn)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd daiengineer-website

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Site URL (used for sitemap, SEO)
SITE_URL=https://daiengineer.com

# Contact Form - Resend API (https://resend.com)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Contact Form - Email Addresses
CONTACT_TO_EMAIL=dai2engineer@gmail.com
CONTACT_FROM_EMAIL=noreply@daiengineer.com

# Optional: Analytics (Plausible)
# NEXT_PUBLIC_PLAUSIBLE_DOMAIN=daiengineer.com
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout with navbar/footer
│   ├── services/          # Services page
│   ├── pricing/           # Pricing page
│   ├── about/             # About page
│   ├── contact/           # Contact page with form
│   │   ├── page.tsx
│   │   ├── ContactForm.tsx
│   │   └── actions.ts     # Server action for form
│   ├── security/          # Security page
│   ├── legal/             # Legal pages
│   │   ├── layout.tsx
│   │   ├── terms/
│   │   ├── privacy/
│   │   ├── cookies/
│   │   └── refund/
│   ├── sitemap.ts         # Dynamic sitemap
│   ├── robots.ts          # Robots.txt generation
│   ├── icon.tsx           # Favicon generation
│   └── opengraph-image.tsx # OG image generation
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Section.tsx
│       └── Icons.tsx
└── lib/
    ├── config.ts          # Site configuration
    └── contact-schema.ts  # Form validation schema
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository on [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

### Deploy via Docker (Alternative)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

Update `next.config.js` for standalone output:

```js
const nextConfig = {
  output: 'standalone',
  // ... other config
}
```

Build and run:

```bash
docker build -t daiengineer-website .
docker run -p 3000:3000 daiengineer-website
```

## Customization

### Update Company Information

Edit `src/lib/config.ts` to update:

- Company name and legal name
- Contact email
- Physical address
- KVK (Chamber of Commerce) number
- VAT number
- Social links

### Update Services and Pricing

Services and pricing models are defined in `src/lib/config.ts`:

- `services` array: Service offerings
- `pricingModels` array: Engagement models and pricing

### Update Legal Pages

Legal pages are in `src/app/legal/`. Update the content to match your actual business terms and policies.

## Stripe Public Website Checklist

This website is designed to meet Stripe's requirements for business verification:

| Requirement | Implementation |
|-------------|----------------|
| Company name | Navbar, Footer, About page |
| Description of business | Home page hero, About page |
| Contact information | Footer, Contact page |
| Physical/registered address | Footer, About page |
| Terms of Service | `/legal/terms` |
| Privacy Policy | `/legal/privacy` |
| Refund/Cancellation Policy | `/legal/refund` |
| Cookie Policy | `/legal/cookies` |
| Clear pricing (or request quote) | `/pricing` page |
| No misleading claims | All content reviewed for compliance |

### Before Going Live

1. **Update all TODO placeholders** in `src/lib/config.ts`:
   - Company address (street, postal code)
   - KVK number
   - VAT number (if applicable)
   - Social media links

2. **Review all legal pages** with a legal professional

3. **Set up email service**:
   - Create account at [Resend](https://resend.com)
   - Verify your domain
   - Add API key to environment variables

4. **Test contact form** in production environment

5. **Set up analytics** (optional):
   - Create account at [Plausible](https://plausible.io) (or alternative)
   - Add domain to environment variables

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Email**: [Resend](https://resend.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Hosting**: [Vercel](https://vercel.com/) (recommended)

## License

This project is proprietary. All rights reserved.

---

Built for [Daiengineer](https://daiengineer.com) - AI Solutions Built for Real Operations
