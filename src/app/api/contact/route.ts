import { NextResponse } from 'next/server'
import { resend, OWNER_EMAIL } from '@/lib/resend'
import { SITE_CONFIG } from '@/lib/constants'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    await resend.emails.send({
      from: `${SITE_CONFIG.name} <onboarding@resend.dev>`,
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `Contact Form: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #4A2518;">New Contact Message</h1>
          <p><strong>From:</strong> ${name} (<a href="mailto:${email}">${email}</a>)</p>
          <h3>Message:</h3>
          <p style="background: #f5f5f5; padding: 16px; border-radius: 8px;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Failed to send message.' },
      { status: 500 }
    )
  }
}
