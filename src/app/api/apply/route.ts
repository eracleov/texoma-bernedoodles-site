import { NextResponse } from 'next/server'
import { resend, OWNER_EMAIL } from '@/lib/resend'
import { SITE_CONFIG } from '@/lib/constants'
import { getPuppyBySlug } from '@/data/puppies'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, puppy, message } = body

    if (!name || !email || !phone || !puppy || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    const puppyData = getPuppyBySlug(puppy)
    const puppyName = puppyData?.name || puppy

    // Send confirmation email to the applicant
    await resend.emails.send({
      from: `${SITE_CONFIG.name} <onboarding@resend.dev>`,
      to: email,
      subject: `Application Received — ${SITE_CONFIG.name}`,
      html: `
        <div style="font-family: 'Nunito', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #4A2518;">Thank you, ${name}!</h1>
          <p>We received your application for <strong>${puppyName}</strong>.</p>
          <p>We review applications within <strong>48 hours</strong> and will contact you at <strong>${phone}</strong> or <strong>${email}</strong>.</p>
          <p>If you have any questions in the meantime, feel free to call us at ${SITE_CONFIG.phone} or reply to this email.</p>
          <br/>
          <p>Warm regards,<br/><strong>${SITE_CONFIG.name}</strong><br/>${SITE_CONFIG.location}</p>
        </div>
      `,
    })

    // Send notification email to the owner
    await resend.emails.send({
      from: `${SITE_CONFIG.name} <onboarding@resend.dev>`,
      to: OWNER_EMAIL,
      subject: `New Application: ${name} for ${puppyName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #4A2518;">New Puppy Application!</h1>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold;">Name:</td><td>${name}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td><a href="tel:${phone}">${phone}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Puppy:</td><td>${puppyName}</td></tr>
          </table>
          <h3 style="margin-top: 20px;">Message:</h3>
          <p style="background: #f5f5f5; padding: 16px; border-radius: 8px;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    )
  }
}
