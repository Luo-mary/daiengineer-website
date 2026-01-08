import type { Metadata } from 'next'
import Link from 'next/link'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Card, CardTitle, CardContent } from '@/components/ui/Card'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Daiengineer, an AI solutions company based in the Netherlands. Our mission, values, and approach to building practical AI systems.',
}

const values = [
  {
    title: 'Practicality Over Hype',
    description:
      'We focus on AI solutions that deliver real value, not buzzwords. Every recommendation is grounded in what actually works for your situation.',
  },
  {
    title: 'Transparency',
    description:
      'Clear communication, honest assessments, and straightforward pricing. We tell you what we can and cannot do.',
  },
  {
    title: 'Responsibility',
    description:
      'We build AI systems with proper safeguards, documentation, and human oversight. Ethics and safety are not afterthoughts.',
  },
  {
    title: 'Partnership',
    description:
      'We work alongside your team, not as outside consultants who disappear. Knowledge transfer is part of every engagement.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
              About {siteConfig.name}
            </h1>
            <p className="mt-6 text-lg text-neutral-600">
              We&apos;re an AI solutions company based in the Netherlands. We
              help organizations design, build, and deploy practical AI systems
              that solve real problems.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-neutral-900">Our Mission</h2>
          <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
            AI has enormous potential, but realizing that potential requires
            practical expertise and thoughtful implementation. Too many
            organizations struggle to move from AI concepts to working systems
            that deliver value.
          </p>
          <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
            We exist to bridge that gap. We help organizations cut through the
            hype, identify meaningful opportunities, and implement AI solutions
            that actually work in real operational contexts.
          </p>
          <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
            Our focus is on practical results, not impressive demos. We measure
            success by the lasting value our solutions create for our clients.
          </p>
        </div>
      </Section>

      {/* Values */}
      <Section background="gray">
        <SectionHeader
          title="Our Values"
          subtitle="The principles that guide how we work."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value) => (
            <Card key={value.title} hover={false}>
              <CardTitle>{value.title}</CardTitle>
              <CardContent className="mt-2">
                <p className="text-neutral-600">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Company Details */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">
            Company Details
          </h2>
          <div className="bg-neutral-50 rounded-lg p-6 md:p-8">
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-neutral-500">
                  Company Name
                </dt>
                <dd className="mt-1 text-neutral-900">{siteConfig.legalName}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-neutral-500">
                  Location
                </dt>
                <dd className="mt-1 text-neutral-900">
                  {siteConfig.address.full}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-neutral-500">
                  Contact Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Approach */}
      <Section background="gray">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">
            Our Approach
          </h2>
          <div className="prose prose-neutral max-w-none">
            <p className="text-lg text-neutral-600">
              We believe good AI projects share certain characteristics:
            </p>
            <ul className="mt-4 space-y-3 text-neutral-600">
              <li>
                <strong className="text-neutral-900">
                  Clear problem definition
                </strong>{' '}
                &mdash; Understanding what you&apos;re trying to solve before
                jumping to solutions.
              </li>
              <li>
                <strong className="text-neutral-900">Appropriate scope</strong>{' '}
                &mdash; Starting with focused implementations that can expand
                based on results.
              </li>
              <li>
                <strong className="text-neutral-900">Quality data</strong>{' '}
                &mdash; Investing in the data foundation that AI systems need to
                succeed.
              </li>
              <li>
                <strong className="text-neutral-900">Human oversight</strong>{' '}
                &mdash; Building in appropriate controls and feedback mechanisms.
              </li>
              <li>
                <strong className="text-neutral-900">Measurable outcomes</strong>{' '}
                &mdash; Defining success criteria upfront and tracking progress
                honestly.
              </li>
            </ul>
            <p className="mt-6 text-lg text-neutral-600">
              We bring this mindset to every engagement, whether it&apos;s a
              short discovery sprint or a multi-month build project.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-neutral-900">
            Let&apos;s Talk
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Interested in working together? We&apos;d love to hear about your
            challenges and explore how we might help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Get in Touch
            </Link>
            <Link href="/services" className="btn-outline">
              View Our Services
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
