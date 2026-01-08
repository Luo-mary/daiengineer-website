interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  background?: 'white' | 'gray' | 'dark'
}

const backgroundStyles = {
  white: 'bg-white',
  gray: 'bg-neutral-50',
  dark: 'bg-neutral-900 text-white',
}

export function Section({
  children,
  className = '',
  id,
  background = 'white',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${backgroundStyles[background]} ${className}`}
    >
      <div className="container-custom">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
  centered?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  className = '',
  centered = true,
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : ''} ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-neutral-600">{subtitle}</p>
      )}
    </div>
  )
}
