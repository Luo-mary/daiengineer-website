import type { Metadata } from 'next'
import { Section } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { MailIcon, LocationIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/lib/config'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Daiengineer. Contact us to discuss your AI project or request a consultation.',
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
              Contact Us
            </h1>
            <p className="mt-6 text-lg text-neutral-600">
              Have a question or want to discuss a project? We&apos;d love to
              hear from you. Fill out the form below or reach out directly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <Section background="white">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card hover={false}>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </Card>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {/* Email */}
            <Card hover={false}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                  <MailIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">Email</h3>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 text-primary-600 hover:text-primary-700"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </Card>

            {/* Location */}
            <Card hover={false}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                  <LocationIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">Location</h3>
                  <p className="mt-1 text-neutral-600">
                    {siteConfig.address.full}
                  </p>
                </div>
              </div>
            </Card>

            {/* Response Time */}
            <Card hover={false} className="bg-neutral-50 border-0">
              <h3 className="font-semibold text-neutral-900">Response Time</h3>
              <p className="mt-2 text-sm text-neutral-600">
                We typically respond within 1-2 business days. For urgent
                matters, please mention it in your message.
              </p>
            </Card>

            {/* Calendly Placeholder */}
            <Card hover={false} className="bg-primary-50 border-primary-100">
              <h3 className="font-semibold text-neutral-900">
                Book a Call
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Prefer to schedule a call directly? Use our booking link.
              </p>
              {/* TODO: Add Calendly link */}
              <p className="mt-4 text-sm text-neutral-500 italic">
                Booking link coming soon. For now, please use the contact form
                and we&apos;ll schedule a time that works for you.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 text-center mb-8">
            Before You Reach Out
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-neutral-900">
                What information should I include?
              </h3>
              <p className="mt-2 text-neutral-600">
                A brief description of your project or challenge, your timeline
                (if any), and any relevant context helps us provide a more
                useful response.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">
                Is the initial consultation free?
              </h3>
              <p className="mt-2 text-neutral-600">
                Yes, we offer a free initial consultation (typically 30-60
                minutes) to understand your needs and see if we&apos;re a good
                fit.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">
                What happens after I submit the form?
              </h3>
              <p className="mt-2 text-neutral-600">
                We&apos;ll review your message and respond within 1-2 business
                days, usually with some initial thoughts and suggested next
                steps.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
