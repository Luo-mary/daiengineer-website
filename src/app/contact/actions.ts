'use server'

import { Resend } from 'resend'
import { contactFormSchema, ContactFormState } from '@/lib/contact-schema'
import { siteConfig } from '@/lib/config'

// Simple in-memory rate limiting
// Note: This resets on serverless cold starts. For production at scale,
// consider using Redis or a similar persistent store.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()
const RATE_LIMIT = 5 // Max submissions per window
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour in ms

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return true
  }

  if (record.count >= RATE_LIMIT) {
    return false
  }

  record.count++
  return true
}

export async function submitContactForm(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  // Get client IP for rate limiting (best effort in serverless)
  const ip =
    (formData.get('_ip') as string) || 'unknown'

  // Check rate limit
  if (!checkRateLimit(ip)) {
    return {
      success: false,
      message:
        'Too many submissions. Please try again later or email us directly.',
    }
  }

  // Parse form data
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    message: formData.get('message'),
    website: formData.get('website'), // Honeypot
  }

  // Validate form data
  const result = contactFormSchema.safeParse(rawData)

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors
    return {
      success: false,
      message: 'Please check the form for errors.',
      errors: fieldErrors as ContactFormState['errors'],
    }
  }

  // Check honeypot (bot detection)
  if (result.data.website && result.data.website.length > 0) {
    // Silently succeed to not alert bots
    return {
      success: true,
      message: 'Thank you for your message. We will be in touch soon.',
    }
  }

  // Send email via Resend
  const resendApiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || `noreply@${new URL(siteConfig.url).hostname}`

  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not configured')
    // In development, log the message instead of failing
    if (process.env.NODE_ENV === 'development') {
      console.log('Contact form submission:', result.data)
      return {
        success: true,
        message:
          'Thank you for your message. We will be in touch soon. (Dev mode: email not sent)',
      }
    }
    return {
      success: false,
      message:
        'Unable to send message at this time. Please email us directly at ' +
        siteConfig.contact.email,
    }
  }

  try {
    const resend = new Resend(resendApiKey)

    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      reply_to: result.data.email,
      subject: `New Contact Form Submission from ${result.data.name}`,
      text: `
Name: ${result.data.name}
Email: ${result.data.email}
Company: ${result.data.company || 'Not provided'}

Message:
${result.data.message}

---
This message was sent via the ${siteConfig.name} website contact form.
      `.trim(),
      html: `
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> ${escapeHtml(result.data.name)}</p>
<p><strong>Email:</strong> ${escapeHtml(result.data.email)}</p>
<p><strong>Company:</strong> ${escapeHtml(result.data.company || 'Not provided')}</p>
<h3>Message:</h3>
<p style="white-space: pre-wrap;">${escapeHtml(result.data.message)}</p>
<hr>
<p style="color: #666; font-size: 12px;">This message was sent via the ${siteConfig.name} website contact form.</p>
      `.trim(),
    })

    return {
      success: true,
      message:
        'Thank you for your message. We will review it and get back to you soon.',
    }
  } catch (error) {
    console.error('Failed to send contact form email:', error)
    return {
      success: false,
      message:
        'Unable to send message at this time. Please email us directly at ' +
        siteConfig.contact.email,
    }
  }
}

// Simple HTML escaping for email content
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
