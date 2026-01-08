import Link from 'next/link'
import { siteConfig } from '@/lib/config'

const footerLinks = {
  services: [
    { href: '/services#ai-strategy', label: 'AI Strategy' },
    { href: '/services#llm-apps', label: 'LLM Apps & Agents' },
    { href: '/services#data-engineering', label: 'Data Engineering' },
    { href: '/services#responsible-ai', label: 'Responsible AI' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/contact', label: 'Contact' },
    { href: '/security', label: 'Security' },
  ],
  legal: [
    { href: '/legal/terms', label: 'Terms of Service' },
    { href: '/legal/privacy', label: 'Privacy Policy' },
    { href: '/legal/cookies', label: 'Cookie Policy' },
    { href: '/legal/refund', label: 'Refund Policy' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 text-neutral-300" role="contentinfo">
      <div className="container-custom py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-xl font-bold text-white hover:text-primary-400 transition-colors"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-4 text-sm text-neutral-400">
              {siteConfig.tagline}
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <p className="text-neutral-400">
                <span className="text-neutral-300 font-medium">
                  {siteConfig.legalName}
                </span>
              </p>
              <p className="text-neutral-400">{siteConfig.address.full}</p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-400">
              &copy; {currentYear} {siteConfig.legalName}. All rights reserved.
            </p>
            <p className="text-sm text-neutral-500">
              Based in {siteConfig.address.city}, {siteConfig.address.country}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
