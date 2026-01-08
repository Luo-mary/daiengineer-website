import Link from 'next/link'

const legalNavLinks = [
  { href: '/legal/terms', label: 'Terms of Service' },
  { href: '/legal/privacy', label: 'Privacy Policy' },
  { href: '/legal/cookies', label: 'Cookie Policy' },
  { href: '/legal/refund', label: 'Refund Policy' },
]

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-8">
        <div className="container-custom">
          <h1 className="text-2xl font-bold text-neutral-900">
            Legal Information
          </h1>
          <nav className="mt-4 flex flex-wrap gap-4" aria-label="Legal pages">
            {legalNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-600 hover:text-primary-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12 md:py-16">
        <div className="max-w-3xl prose prose-neutral prose-headings:font-semibold prose-a:text-primary-600">
          {children}
        </div>
      </div>
    </div>
  )
}
