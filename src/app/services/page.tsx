import type { Metadata } from 'next'
import Link from 'next/link'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Card, CardTitle, CardContent } from '@/components/ui/Card'
import { ServiceIcon, CheckIcon } from '@/components/ui/Icons'
import { services } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI consulting services including strategy, LLM application development, data engineering, and responsible AI implementation.',
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
              Our Services
            </h1>
            <p className="mt-6 text-lg text-neutral-600">
              We offer practical AI services designed to deliver real value.
              Each engagement is tailored to your specific needs and context.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <Section background="white">
        <div className="space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-24"
            >
              <div
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-start ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-neutral-900">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-lg text-neutral-600 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <div className="px-3 py-1 bg-neutral-100 rounded-full text-neutral-700">
                      Timeline: {service.timeline}
                    </div>
                  </div>
                  <p className="mt-6 text-sm text-neutral-500">
                    <span className="font-medium text-neutral-700">
                      Best for:
                    </span>{' '}
                    {service.forWhom}
                  </p>
                </div>

                {/* Deliverables Card */}
                <Card
                  className={`bg-neutral-50 border-0 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                  hover={false}
                >
                  <CardTitle as="h3" className="text-lg mb-4">
                    What You Get
                  </CardTitle>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckIcon className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                          <span className="text-neutral-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {index < services.length - 1 && (
                <hr className="mt-16 md:mt-24 border-neutral-200" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Disclaimer */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">
            Important Note
          </h2>
          <p className="text-neutral-600">
            Every project is unique. The services, timelines, and deliverables
            described above are typical examples. Actual scope, timeline, and
            pricing are determined based on your specific requirements and
            context. We do not guarantee specific outcomes, as results depend on
            many factors including data quality, organizational readiness, and
            implementation context.
          </p>
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <SectionHeader
          title="Ready to Get Started?"
          subtitle="Let's discuss how we can help with your specific needs."
        />
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Schedule a Consultation
          </Link>
          <Link href="/pricing" className="btn-outline">
            View Pricing Models
          </Link>
        </div>
      </Section>
    </>
  )
}
