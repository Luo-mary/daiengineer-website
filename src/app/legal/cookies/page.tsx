import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}. Learn about how we use cookies and similar technologies.`,
}

export default function CookiesPage() {
  const lastUpdated = 'January 2025'

  return (
    <article>
      <h2>Cookie Policy</h2>
      <p className="text-sm text-neutral-500">Last updated: {lastUpdated}</p>

      <p>
        This Cookie Policy explains how {siteConfig.legalName} (&quot;{siteConfig.name}&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) uses cookies and similar technologies on our website.
      </p>

      <h3>1. What Are Cookies?</h3>
      <p>
        Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit a website. They are widely used to make websites work efficiently and to provide information to website owners.
      </p>

      <h3>2. How We Use Cookies</h3>
      <p>
        We use a minimal set of cookies that are necessary for our website to function properly. We prioritize your privacy and avoid unnecessary tracking.
      </p>

      <h4>Essential Cookies</h4>
      <p>
        These cookies are necessary for the website to function and cannot be switched off. They include:
      </p>
      <ul>
        <li><strong>Session cookies:</strong> Temporary cookies that expire when you close your browser. Used to maintain your session as you navigate the site.</li>
        <li><strong>Security cookies:</strong> Used to prevent cross-site request forgery (CSRF) attacks and ensure secure form submissions.</li>
      </ul>

      <h4>Analytics Cookies (Optional)</h4>
      <p>
        If enabled, we may use privacy-friendly analytics to understand how visitors interact with our website. We use Plausible Analytics, which:
      </p>
      <ul>
        <li>Does not use cookies for tracking</li>
        <li>Does not collect personal data</li>
        <li>Does not track users across websites</li>
        <li>Is GDPR, CCPA, and PECR compliant</li>
      </ul>
      <p>
        Traditional analytics cookies (Google Analytics, etc.) are not used on this website.
      </p>

      <h3>3. Types of Cookies We Use</h3>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-neutral-200">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-neutral-900 border-b">Cookie Name</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-neutral-900 border-b">Purpose</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-neutral-900 border-b">Duration</th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-neutral-900 border-b">Type</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-4 py-2 text-sm text-neutral-700 border-b">__Host-next-auth.csrf-token</td>
              <td className="px-4 py-2 text-sm text-neutral-700 border-b">CSRF protection for forms</td>
              <td className="px-4 py-2 text-sm text-neutral-700 border-b">Session</td>
              <td className="px-4 py-2 text-sm text-neutral-700 border-b">Essential</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-neutral-500 mt-2">
        Note: This is a minimal cookie implementation. The actual cookies may vary slightly based on technical requirements.
      </p>

      <h3>4. Third-Party Cookies</h3>
      <p>
        We minimize the use of third-party services that set cookies. Currently, we do not use:
      </p>
      <ul>
        <li>Social media tracking pixels</li>
        <li>Advertising cookies</li>
        <li>Third-party analytics that track users across sites</li>
      </ul>
      <p>
        If we embed third-party content (such as videos), those services may set their own cookies. We will inform you when this is the case.
      </p>

      <h3>5. Managing Cookies</h3>
      <p>
        You can control and manage cookies through your browser settings. Most browsers allow you to:
      </p>
      <ul>
        <li>View what cookies are stored and delete them individually</li>
        <li>Block third-party cookies</li>
        <li>Block cookies from specific sites</li>
        <li>Block all cookies</li>
        <li>Delete all cookies when you close your browser</li>
      </ul>
      <p>
        Please note that blocking essential cookies may affect the functionality of our website.
      </p>
      <p>
        For more information about managing cookies in your browser:
      </p>
      <ul>
        <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
        <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
        <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
        <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
      </ul>

      <h3>6. Do Not Track</h3>
      <p>
        Our website respects &quot;Do Not Track&quot; signals from your browser. When enabled, we disable any optional analytics tracking.
      </p>

      <h3>7. Changes to This Policy</h3>
      <p>
        We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date.
      </p>

      <h3>8. Contact Us</h3>
      <p>
        If you have questions about our use of cookies, please contact us at:{' '}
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
