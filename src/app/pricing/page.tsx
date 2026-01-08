import type { Metadata } from 'next'
import Link from 'next/link'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Card, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { CheckIcon, XIcon } from '@/components/ui/Icons'
import { pricingModels } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent pricing models for AI consulting services. Discovery sprints, build projects, and retainer engagements.',
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
              Pricing
            </h1>
            <p className="mt-6 text-lg text-neutral-600">
              We offer flexible engagement models to match your needs. All
              pricing is indicative&mdash;final quotes are based on specific
              project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Models */}
      <Section background="white">
        <div className="grid lg:grid-cols-3 gap-8">
          {pricingModels.map((model) => (
            <Card key={model.id} className="flex flex-col">
              <div>
                <CardTitle as="h2" className="text-2xl">
                  {model.name}
                </CardTitle>
                <CardDescription className="mt-2">
                  {model.description}
                </CardDescription>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-neutral-900">
                    {model.priceRange}
                  </span>
                </div>
                <p className="mt-1 text-sm text-neutral-500">
                  Duration: {model.duration}
                </p>
              </div>

              <CardContent className="flex-grow mt-6">
                <div className="space-y-6">
                  {/* What's Included */}
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-2">
                      {model.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-neutral-600">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What's Not Included */}
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">
                      Not Included
                    </h3>
                    <ul className="space-y-2">
                      {model.notIncludes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <XIcon className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-neutral-500">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <p className="text-sm text-neutral-600">
                  <span className="font-medium">Ideal for:</span>{' '}
                  {model.idealFor}
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section background="gray">
        <SectionHeader
          title="How Pricing Works"
          subtitle="Our process for creating accurate, fair quotes."
        />
        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 text-white font-bold text-sm flex items-center justify-center">
                1
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900">
                  Initial Conversation
                </h3>
                <p className="mt-1 text-neutral-600">
                  We start with a free consultation to understand your goals,
                  constraints, and context. This typically takes 30-60 minutes.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 text-white font-bold text-sm flex items-center justify-center">
                2
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900">
                  Scope Definition
                </h3>
                <p className="mt-1 text-neutral-600">
                  Based on our discussion, we define clear deliverables,
                  timeline, and success criteria. You&apos;ll know exactly what
                  you&apos;re getting.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 text-white font-bold text-sm flex items-center justify-center">
                3
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900">
                  Detailed Quote
                </h3>
                <p className="mt-1 text-neutral-600">
                  We provide a detailed proposal with fixed pricing for defined
                  scope. No hidden fees or surprise charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section background="white">
        <SectionHeader title="Common Questions" />
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">
              Can you work within our budget?
            </h3>
            <p className="mt-2 text-neutral-600">
              We&apos;re flexible and can often adjust scope to fit reasonable
              budgets. The best approach is to share your budget constraints
              during our initial conversation so we can propose appropriate
              options.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">
              What payment terms do you offer?
            </h3>
            <p className="mt-2 text-neutral-600">
              Typically, we work with milestone-based payments: a portion
              upfront, payments at key milestones, and final payment upon
              completion. For retainer engagements, we invoice monthly.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">
              What if the project scope changes?
            </h3>
            <p className="mt-2 text-neutral-600">
              Scope changes happen. We document change requests, assess impact
              on timeline and cost, and get your approval before proceeding.
              Transparency is key.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">
              Do you guarantee results?
            </h3>
            <p className="mt-2 text-neutral-600">
              We guarantee our commitment, expertise, and deliverables, but we
              don&apos;t guarantee specific business outcomes. AI project
              success depends on many factors including data quality,
              organizational readiness, and implementation context.
            </p>
          </div>
        </div>
      </Section>

      {/* Disclaimer */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-3">
              Pricing Disclaimer
            </h2>
            <p className="text-sm text-neutral-600">
              The prices shown are indicative ranges based on typical project
              scopes. Actual pricing depends on specific requirements,
              complexity, timeline, and other factors. We provide detailed,
              fixed-price quotes after understanding your specific needs. All
              prices are exclusive of VAT where applicable. We do not guarantee
              specific business outcomes or financial returns from our services.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-neutral-900">
            Get a Custom Quote
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Every project is unique. Let&apos;s discuss your specific needs and
            create a proposal that works for you.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
