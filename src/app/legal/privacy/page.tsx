import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your personal data.`,
}

export default function PrivacyPage() {
  const lastUpdated = 'January 2025'

  return (
    <article>
      <h2>Privacy Policy</h2>
      <p className="text-sm text-neutral-500">Last updated: {lastUpdated}</p>

      <p>
        {siteConfig.legalName} (&quot;{siteConfig.name}&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services.
      </p>

      <h3>1. Information We Collect</h3>

      <h4>Information You Provide</h4>
      <p>We collect information that you voluntarily provide to us, including:</p>
      <ul>
        <li><strong>Contact information:</strong> name, email address, phone number, company name</li>
        <li><strong>Communication content:</strong> messages sent through our contact form or email</li>
        <li><strong>Project information:</strong> details about your business, requirements, and data shared during engagements</li>
      </ul>

      <h4>Automatically Collected Information</h4>
      <p>When you visit our website, we may automatically collect:</p>
      <ul>
        <li><strong>Device information:</strong> browser type, operating system, device type</li>
        <li><strong>Usage data:</strong> pages visited, time spent on pages, referring URLs</li>
        <li><strong>IP address:</strong> used for security and analytics purposes</li>
      </ul>
      <p>
        We use privacy-friendly analytics and do not use invasive tracking technologies.
      </p>

      <h3>2. How We Use Your Information</h3>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your inquiries and communicate with you</li>
        <li>Provide, maintain, and improve our services</li>
        <li>Fulfill our contractual obligations</li>
        <li>Send administrative information (invoices, project updates)</li>
        <li>Protect against fraud and ensure security</li>
        <li>Comply with legal obligations</li>
        <li>Analyze website usage to improve user experience</li>
      </ul>

      <h3>3. Legal Basis for Processing (GDPR)</h3>
      <p>Under the General Data Protection Regulation (GDPR), we process your personal data based on:</p>
      <ul>
        <li><strong>Contract:</strong> Processing necessary to perform services you&apos;ve requested</li>
        <li><strong>Legitimate interests:</strong> Processing for our legitimate business interests (e.g., responding to inquiries, improving our services)</li>
        <li><strong>Consent:</strong> Where you have given explicit consent</li>
        <li><strong>Legal obligation:</strong> Where we are required to process data by law</li>
      </ul>

      <h3>4. Data Sharing and Disclosure</h3>
      <p>We do not sell your personal information. We may share your information with:</p>
      <ul>
        <li><strong>Service providers:</strong> Third parties that help us operate our business (e.g., email service providers, cloud hosting). These providers are bound by confidentiality obligations.</li>
        <li><strong>Legal requirements:</strong> When required by law, court order, or government request</li>
        <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets (with prior notice)</li>
      </ul>

      <h3>5. Data Retention</h3>
      <p>We retain your personal data only as long as necessary to:</p>
      <ul>
        <li>Provide services to you</li>
        <li>Comply with legal obligations</li>
        <li>Resolve disputes and enforce agreements</li>
      </ul>
      <p>
        Contact form submissions are retained for up to 2 years. Project-related data is retained according to the terms of the specific engagement and applicable legal requirements.
      </p>

      <h3>6. Your Rights</h3>
      <p>Under GDPR and Dutch law, you have the right to:</p>
      <ul>
        <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
        <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
        <li><strong>Erasure:</strong> Request deletion of your personal data (&quot;right to be forgotten&quot;)</li>
        <li><strong>Restriction:</strong> Request restriction of processing</li>
        <li><strong>Portability:</strong> Request transfer of your data in a machine-readable format</li>
        <li><strong>Object:</strong> Object to processing based on legitimate interests</li>
        <li><strong>Withdraw consent:</strong> Withdraw consent where processing is based on consent</li>
      </ul>
      <p>
        To exercise these rights, contact us at{' '}
        <a href={`mailto:${siteConfig.contact.email}`}>
          {siteConfig.contact.email}
        </a>. We will respond within 30 days.
      </p>

      <h3>7. Data Security</h3>
      <p>
        We implement appropriate technical and organizational measures to protect your personal data, including:
      </p>
      <ul>
        <li>Encryption of data in transit and at rest</li>
        <li>Access controls and authentication</li>
        <li>Regular security assessments</li>
        <li>Employee confidentiality obligations</li>
      </ul>
      <p>
        However, no method of transmission or storage is 100% secure. We cannot guarantee absolute security.
      </p>

      <h3>8. International Data Transfers</h3>
      <p>
        Your data may be transferred to and processed in countries outside the European Economic Area (EEA). When this occurs, we ensure appropriate safeguards are in place, such as:
      </p>
      <ul>
        <li>Standard Contractual Clauses approved by the European Commission</li>
        <li>Adequacy decisions by the European Commission</li>
      </ul>

      <h3>9. Children&apos;s Privacy</h3>
      <p>
        Our services are not directed to individuals under 16 years of age. We do not knowingly collect personal information from children.
      </p>

      <h3>10. Third-Party Links</h3>
      <p>
        Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites. We encourage you to review their privacy policies.
      </p>

      <h3>11. Changes to This Policy</h3>
      <p>
        We may update this Privacy Policy from time to time. The updated version will be indicated by the &quot;Last updated&quot; date. We encourage you to review this policy periodically.
      </p>

      <h3>12. Contact Us</h3>
      <p>
        If you have questions about this Privacy Policy or want to exercise your rights, please contact us:
      </p>
      <ul>
        <li>Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
        <li>Address: {siteConfig.address.full}</li>
      </ul>

      <h3>13. Supervisory Authority</h3>
      <p>
        If you believe we have not adequately addressed your privacy concerns, you have the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens):
      </p>
      <p>
        <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener noreferrer">
          https://autoriteitpersoonsgegevens.nl
        </a>
      </p>

      <div className="mt-12 p-4 bg-neutral-50 rounded-lg">
        <p className="text-sm text-neutral-600">
          <strong>Data Controller:</strong>
          <br />
          {siteConfig.legalName}
          <br />
          {siteConfig.address.full}
          <br />
          {siteConfig.contact.email}
        </p>
      </div>
    </article>
  )
}
