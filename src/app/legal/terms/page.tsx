import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.name}. Read our terms and conditions for using our AI consulting services.`,
}

export default function TermsPage() {
  const lastUpdated = 'January 2025'

  return (
    <article>
      <h2>Terms of Service</h2>
      <p className="text-sm text-neutral-500">Last updated: {lastUpdated}</p>

      <h3>1. Agreement to Terms</h3>
      <p>
        By accessing or using the services provided by {siteConfig.legalName} (&quot;{siteConfig.name}&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
      </p>

      <h3>2. Services</h3>
      <p>
        {siteConfig.name} provides AI consulting and development services, including but not limited to:
      </p>
      <ul>
        <li>AI strategy and roadmapping</li>
        <li>LLM application development</li>
        <li>Data engineering and MLOps</li>
        <li>Responsible AI governance consulting</li>
      </ul>
      <p>
        Specific services, deliverables, timelines, and pricing are defined in individual project agreements or statements of work.
      </p>

      <h3>3. Engagement Terms</h3>
      <p>
        All service engagements are governed by a separate agreement or statement of work that outlines:
      </p>
      <ul>
        <li>Scope of work and deliverables</li>
        <li>Timeline and milestones</li>
        <li>Pricing and payment terms</li>
        <li>Intellectual property arrangements</li>
        <li>Confidentiality obligations</li>
      </ul>
      <p>
        In case of conflict between these Terms of Service and a project agreement, the project agreement shall prevail.
      </p>

      <h3>4. No Guarantee of Results</h3>
      <p>
        While we strive to deliver high-quality services, we do not guarantee specific business outcomes, financial returns, or results from our services. The success of AI implementations depends on many factors including but not limited to data quality, organizational readiness, market conditions, and implementation context.
      </p>
      <p>
        We guarantee our professional commitment, expertise, and delivery of agreed-upon deliverables, but not specific performance improvements or business metrics.
      </p>

      <h3>5. Client Responsibilities</h3>
      <p>
        Clients are responsible for:
      </p>
      <ul>
        <li>Providing accurate and timely information necessary for the project</li>
        <li>Ensuring they have the right to share any data or materials provided to us</li>
        <li>Designating appropriate personnel for collaboration and decision-making</li>
        <li>Reviewing and providing feedback on deliverables in a timely manner</li>
        <li>Ensuring compliance with applicable laws and regulations in their use of our deliverables</li>
      </ul>

      <h3>6. Intellectual Property</h3>
      <p>
        Unless otherwise agreed in writing:
      </p>
      <ul>
        <li>Clients retain ownership of their data and pre-existing intellectual property</li>
        <li>Deliverables created specifically for a client are transferred to the client upon full payment</li>
        <li>We retain ownership of our pre-existing tools, methodologies, and general knowledge</li>
        <li>We may use anonymized learnings and general insights for other engagements</li>
      </ul>

      <h3>7. Confidentiality</h3>
      <p>
        We treat all client information as confidential and will not disclose it to third parties except:
      </p>
      <ul>
        <li>With your explicit consent</li>
        <li>To our employees or contractors who need access to perform services</li>
        <li>As required by law</li>
      </ul>
      <p>
        Detailed confidentiality terms are typically included in project agreements.
      </p>

      <h3>8. Payment Terms</h3>
      <p>
        Payment terms are specified in individual project agreements. Generally:
      </p>
      <ul>
        <li>Invoices are payable within 14 days unless otherwise agreed</li>
        <li>We may pause work on past-due accounts</li>
        <li>All fees are exclusive of applicable taxes (VAT)</li>
      </ul>

      <h3>9. Limitation of Liability</h3>
      <p>
        To the maximum extent permitted by law:
      </p>
      <ul>
        <li>Our total liability for any claims arising from our services is limited to the fees paid for those services</li>
        <li>We are not liable for indirect, incidental, consequential, or punitive damages</li>
        <li>We are not liable for damages arising from your use or inability to use our deliverables</li>
      </ul>

      <h3>10. Termination</h3>
      <p>
        Either party may terminate a service engagement as specified in the applicable project agreement. Generally:
      </p>
      <ul>
        <li>Either party may terminate with written notice for material breach that remains uncured for 30 days</li>
        <li>Clients remain responsible for payment for work performed up to termination</li>
        <li>We will deliver any completed deliverables upon final payment</li>
      </ul>

      <h3>11. Governing Law</h3>
      <p>
        These Terms of Service and any disputes arising from them shall be governed by the laws of the Netherlands. Any legal proceedings shall be brought in the courts of Amsterdam, the Netherlands.
      </p>

      <h3>12. Changes to Terms</h3>
      <p>
        We may update these Terms of Service from time to time. Material changes will be communicated to active clients. Continued use of our services after changes constitutes acceptance of the updated terms.
      </p>

      <h3>13. Contact</h3>
      <p>
        For questions about these Terms of Service, please contact us at:{' '}
        <a href={`mailto:${siteConfig.contact.email}`}>
          {siteConfig.contact.email}
        </a>
      </p>

      <div className="mt-12 p-4 bg-neutral-50 rounded-lg">
        <p className="text-sm text-neutral-600">
          <strong>{siteConfig.legalName}</strong>
          <br />
          {siteConfig.address.full}
          <br />
          {siteConfig.contact.email}
        </p>
      </div>
    </article>
  )
}
