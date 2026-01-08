import Link from 'next/link'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { ServiceIcon, ArrowRightIcon } from '@/components/ui/Icons'
import { siteConfig, services, processSteps, trustPoints } from '@/lib/config'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-neutral-50 to-white py-20 md:py-32">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 text-balance">
              {siteConfig.name} &mdash; {siteConfig.tagline}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
              We help businesses design, build, and deploy practical AI
              solutions. From strategy to implementation, we focus on what works
              for your specific needs.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book a Call
              </Link>
              <Link href="/pricing" className="btn-outline">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <Section background="white">
        <SectionHeader
          title="What We Do"
          subtitle="We offer practical AI services tailored to your business needs. No hype, just solutions that work."
        />
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="group"
            >
              <Card className="h-full group-hover:border-primary-200">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <div className="flex-grow">
                    <CardTitle className="group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription>{service.shortDescription}</CardDescription>
                    <p className="mt-4 text-sm text-primary-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRightIcon className="w-4 h-4" />
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* How We Work */}
      <Section background="gray">
        <SectionHeader
          title="How We Work"
          subtitle="A straightforward process designed for clarity and results."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-600 text-white font-bold text-lg flex items-center justify-center mx-auto">
                {step.step}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-2 text-neutral-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Trust Section */}
      <Section background="white">
        <SectionHeader
          title="Why Work With Us"
          subtitle="We believe in building trust through transparency and responsible practices."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((point) => (
            <Card key={point.title} hover={false} className="text-center">
              <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-700 flex items-center justify-center mx-auto">
                <ServiceIcon icon={point.icon} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                {point.title}
              </h3>
              <p className="mt-2 text-neutral-600 text-sm">{point.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Case Studies Placeholder */}
      <Section background="gray">
        <SectionHeader
          title="Our Approach in Action"
          subtitle="Examples of how we've helped organizations implement AI solutions."
        />
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="text-sm font-medium text-primary-600 uppercase tracking-wider">
              Financial Services
            </div>
            <CardTitle className="mt-2">Document Processing Pipeline</CardTitle>
            <CardDescription>
              Designed and implemented an AI-powered document processing system
              that reduced manual review time while maintaining compliance
              requirements.
            </CardDescription>
            <p className="mt-4 text-sm text-neutral-500 italic">
              Details available upon request
            </p>
          </Card>
          <Card>
            <div className="text-sm font-medium text-primary-600 uppercase tracking-wider">
              E-commerce
            </div>
            <CardTitle className="mt-2">Customer Support Agent</CardTitle>
            <CardDescription>
              Built an LLM-powered support agent that handles routine inquiries,
              routes complex issues appropriately, and integrates with existing
              support workflows.
            </CardDescription>
            <p className="mt-4 text-sm text-neutral-500 italic">
              Details available upon request
            </p>
          </Card>
          <Card>
            <div className="text-sm font-medium text-primary-600 uppercase tracking-wider">
              Internal Operations
            </div>
            <CardTitle className="mt-2">Knowledge Base RAG System</CardTitle>
            <CardDescription>
              Implemented a retrieval-augmented generation system that helps
              employees find information across disparate internal documentation
              sources.
            </CardDescription>
            <p className="mt-4 text-sm text-neutral-500 italic">
              Details available upon request
            </p>
          </Card>
        </div>
        <p className="mt-8 text-center text-sm text-neutral-500">
          We respect client confidentiality. Detailed case studies are shared
          during consultation.
        </p>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to explore AI for your business?
          </h2>
          <p className="mt-4 text-lg text-neutral-300">
            Let&apos;s discuss your challenges and see how we can help. No
            obligation, just a conversation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn bg-white text-neutral-900 hover:bg-neutral-100"
            >
              Book a Call
            </Link>
            <Link
              href="/pricing"
              className="btn border-2 border-neutral-600 text-white hover:border-neutral-500 hover:bg-neutral-800"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
