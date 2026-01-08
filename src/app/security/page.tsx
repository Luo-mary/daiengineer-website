import type { Metadata } from 'next'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Card, CardTitle, CardContent } from '@/components/ui/Card'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Security',
  description: `Security practices and data handling at ${siteConfig.name}. Learn how we protect your data and maintain confidentiality.`,
}

const securityPractices = [
  {
    title: 'Access Control',
    description:
      'We implement role-based access controls and the principle of least privilege. Only team members who need access to your data for their work will have it.',
  },
  {
    title: 'Encryption',
    description:
      'Data is encrypted in transit using TLS 1.2+ and at rest using industry-standard encryption. We use secure communication channels for all client interactions.',
  },
  {
    title: 'Secure Development',
    description:
      'We follow secure development practices including code review, dependency scanning, and security testing. We stay current with security patches and updates.',
  },
  {
    title: 'Infrastructure Security',
    description:
      'We use reputable cloud providers with strong security practices. Our infrastructure includes firewalls, intrusion detection, and regular security monitoring.',
  },
]

export default function SecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">
              Security & Compliance
            </h1>
            <p className="mt-6 text-lg text-neutral-600">
              We take the security and confidentiality of your data seriously.
              This page outlines our security practices and approach to data
              protection.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">
            Our Commitment
          </h2>
          <p className="text-neutral-600 leading-relaxed">
            Security is foundational to our work. When you share data and access
            with us, you&apos;re trusting us to protect it. We take that trust
            seriously and implement appropriate safeguards throughout our
            operations.
          </p>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            We continuously evaluate and improve our security practices. While
            no system can guarantee absolute security, we strive to follow
            industry best practices appropriate for the nature and sensitivity
            of the data we handle.
          </p>
        </div>
      </Section>

      {/* Security Practices */}
      <Section background="gray">
        <SectionHeader
          title="Security Practices"
          subtitle="Key measures we implement to protect your data."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {securityPractices.map((practice) => (
            <Card key={practice.title} hover={false}>
              <CardTitle>{practice.title}</CardTitle>
              <CardContent className="mt-2">
                <p className="text-neutral-600">{practice.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Data Handling */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Data Handling
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Confidentiality
              </h3>
              <p className="text-neutral-600">
                All client data and project information is treated as
                confidential. We do not share, sell, or use your data for
                purposes other than delivering the services you&apos;ve engaged
                us for. Our team members are bound by confidentiality
                obligations.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Data Minimization
              </h3>
              <p className="text-neutral-600">
                We only collect and process data that is necessary for the
                services we provide. When working with AI models and data
                systems, we use appropriate techniques (such as data sampling,
                anonymization, or synthetic data) when full production data
                isn&apos;t required.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Data Retention
              </h3>
              <p className="text-neutral-600">
                We retain project data only as long as necessary for the
                engagement and any agreed support period. After project
                completion, we can delete your data upon request, subject to any
                legal retention requirements.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Data Location
              </h3>
              <p className="text-neutral-600">
                By default, we process and store data within the European Union.
                If your project requires data processing in other regions, we
                will discuss this with you and ensure appropriate safeguards are
                in place.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Third Parties */}
      <Section background="gray">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Subprocessors & Third Parties
          </h2>
          <p className="text-neutral-600 mb-6">
            We use a limited set of third-party services to deliver our
            services. All subprocessors are selected based on their security
            practices and are bound by appropriate data protection agreements.
          </p>
          <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                <tr>
                  <td className="px-4 py-3 text-sm text-neutral-700">
                    Cloud Infrastructure
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600">
                    Hosting, compute, and storage services
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-neutral-700">
                    Communication
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600">
                    Email, video conferencing, messaging
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-neutral-700">
                    Development Tools
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600">
                    Version control, project management
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-neutral-700">
                    AI/ML Services
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600">
                    Model APIs and ML platforms (as needed per project)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-neutral-500">
            Specific subprocessors used may vary by project. We provide detailed
            subprocessor lists upon request for individual engagements.
          </p>
        </div>
      </Section>

      {/* Compliance */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Compliance & Certifications
          </h2>
          <p className="text-neutral-600 mb-6">
            We are committed to compliance with applicable regulations and
            continuously improving our security posture.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary-600 mt-2" />
              <div>
                <p className="font-medium text-neutral-900">GDPR Compliance</p>
                <p className="text-sm text-neutral-600">
                  We comply with the General Data Protection Regulation for all
                  EU data processing activities.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary-600 mt-2" />
              <div>
                <p className="font-medium text-neutral-900">
                  Dutch Data Protection
                </p>
                <p className="text-sm text-neutral-600">
                  We adhere to Dutch data protection laws (UAVG) and guidelines
                  from the Autoriteit Persoonsgegevens.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-neutral-300 mt-2" />
              <div>
                <p className="font-medium text-neutral-700">
                  Industry Certifications
                </p>
                <p className="text-sm text-neutral-500">
                  We do not currently hold ISO 27001, SOC 2, or similar
                  certifications. If your project requires certified vendors, we
                  will discuss options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Incident Response */}
      <Section background="gray">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Incident Response
          </h2>
          <p className="text-neutral-600 mb-4">
            In the unlikely event of a security incident affecting your data:
          </p>
          <ul className="space-y-2 text-neutral-600">
            <li className="flex items-start gap-2">
              <span className="text-primary-600">1.</span>
              We will notify you promptly (within 72 hours for GDPR-relevant
              incidents)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">2.</span>
              We will provide details about what happened and what data was
              affected
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">3.</span>
              We will take immediate steps to contain and remediate the incident
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">4.</span>
              We will cooperate with you and relevant authorities as needed
            </li>
          </ul>
        </div>
      </Section>

      {/* Contact */}
      <Section background="white">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Questions or Concerns
          </h2>
          <p className="text-neutral-600 mb-4">
            If you have questions about our security practices, need more
            detailed information for your procurement process, or want to report
            a security concern, please contact us:
          </p>
          <div className="bg-neutral-50 rounded-lg p-6">
            <p className="text-neutral-900">
              <strong>Security Contact:</strong>{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-primary-600 hover:text-primary-700"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Please include &quot;Security&quot; in the subject line for security-related
              inquiries.
            </p>
          </div>
        </div>
      </Section>

      {/* Disclaimer */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-neutral-500">
            This page provides a general overview of our security practices. For
            engagements involving sensitive data or regulated industries, we can
            provide additional documentation and discuss specific security
            requirements. Last updated: January 2025.
          </p>
        </div>
      </Section>
    </>
  )
}
