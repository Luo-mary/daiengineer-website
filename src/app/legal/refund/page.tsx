import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: `Refund and Cancellation Policy for ${siteConfig.name}. Understand our policies for service cancellations and refunds.`,
}

export default function RefundPage() {
  const lastUpdated = 'January 2025'

  return (
    <article>
      <h2>Refund and Cancellation Policy</h2>
      <p className="text-sm text-neutral-500">Last updated: {lastUpdated}</p>

      <p>
        This policy outlines how {siteConfig.legalName} (&quot;{siteConfig.name}&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles refunds and cancellations for our consulting services.
      </p>

      <h3>1. Nature of Our Services</h3>
      <p>
        We provide professional consulting services in AI strategy, development, and implementation. Unlike physical products, our services involve time, expertise, and deliverables that are often customized for each client.
      </p>
      <p>
        Because of the nature of consulting services, our refund policy operates on a case-by-case basis, with the principles outlined below.
      </p>

      <h3>2. Before Project Commencement</h3>

      <h4>Cancellation by Client</h4>
      <ul>
        <li><strong>Before contract signing:</strong> Either party may withdraw without obligation.</li>
        <li><strong>After contract signing but before work begins:</strong> Deposits may be refundable minus any costs already incurred (e.g., third-party tools purchased, subcontractor commitments).</li>
      </ul>

      <h4>Cancellation by Daiengineer</h4>
      <p>
        If we cannot proceed with an engagement after accepting it, we will provide full refund of any payments received and reasonable notice.
      </p>

      <h3>3. During Project Execution</h3>

      <h4>Cancellation by Client</h4>
      <p>
        If you wish to cancel an ongoing project:
      </p>
      <ul>
        <li>Please notify us in writing as soon as possible</li>
        <li>Payment is due for all work completed up to the cancellation date</li>
        <li>Any milestone payments for incomplete milestones may be partially refundable, depending on work completed</li>
        <li>We will deliver all completed work and work-in-progress upon final payment</li>
      </ul>

      <h4>Project Termination by Daiengineer</h4>
      <p>
        We may terminate a project if:
      </p>
      <ul>
        <li>Client fails to provide necessary information or access required for the project</li>
        <li>Client fails to make payments as agreed</li>
        <li>Circumstances make the project infeasible or outside our expertise</li>
      </ul>
      <p>
        In such cases, payment terms will be handled according to the project agreement.
      </p>

      <h3>4. After Project Completion</h3>
      <p>
        Once deliverables have been accepted or the acceptance period has passed:
      </p>
      <ul>
        <li>Services are considered rendered and are generally non-refundable</li>
        <li>If deliverables do not meet agreed specifications, we will work to address issues at no additional cost</li>
        <li>If we cannot resolve issues to meet agreed specifications, we will negotiate a fair resolution, which may include partial refunds</li>
      </ul>

      <h3>5. Retainer Services</h3>
      <p>
        For monthly retainer engagements:
      </p>
      <ul>
        <li>Either party may terminate with 30 days written notice</li>
        <li>Unused hours in the final month are generally non-refundable</li>
        <li>We will complete any work-in-progress during the notice period</li>
      </ul>

      <h3>6. Discovery Sprints</h3>
      <p>
        Discovery sprints and similar short engagements:
      </p>
      <ul>
        <li>May be cancelled with full refund before work begins (minus any non-recoverable costs)</li>
        <li>Once work has commenced, refunds are prorated based on work completed</li>
        <li>Upon completion, these engagements are non-refundable</li>
      </ul>

      <h3>7. Requesting a Refund</h3>
      <p>
        To request a refund or discuss cancellation:
      </p>
      <ol>
        <li>Contact us at <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
        <li>Include your project details and reason for the request</li>
        <li>We will review your request and respond within 5 business days</li>
        <li>If approved, refunds will be processed within 14 business days</li>
      </ol>

      <h3>8. Disputes</h3>
      <p>
        If you are dissatisfied with our services, we encourage you to:
      </p>
      <ol>
        <li>Discuss your concerns with us directly first</li>
        <li>Allow us the opportunity to address any issues</li>
        <li>If we cannot reach agreement, we will work in good faith to find a fair resolution</li>
      </ol>
      <p>
        We believe in fair treatment and will consider each situation individually.
      </p>

      <h3>9. Exceptions</h3>
      <p>
        This policy does not cover:
      </p>
      <ul>
        <li>Third-party costs (cloud services, APIs, software licenses) that have already been incurred</li>
        <li>Custom development work that has been delivered and accepted</li>
        <li>Situations where the client has breached the project agreement</li>
      </ul>

      <h3>10. No Guarantee of Results</h3>
      <p>
        <strong>Important:</strong> Refunds are not provided based on business outcomes. We deliver professional services and agreed-upon deliverables, but we do not guarantee specific business results, financial returns, or performance improvements. The success of AI implementations depends on many factors beyond our control.
      </p>

      <h3>11. Changes to This Policy</h3>
      <p>
        We may update this policy from time to time. The updated version will be indicated by the &quot;Last updated&quot; date. Existing project agreements will be governed by the policy in effect at the time of signing.
      </p>

      <h3>12. Contact Us</h3>
      <p>
        For questions about this policy or to request a refund, please contact us:
      </p>
      <ul>
        <li>Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
        <li>Address: {siteConfig.address.full}</li>
      </ul>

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
