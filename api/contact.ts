// Vercel Serverless Function for secure contact form delivery via Resend API
// Set RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel Environment Variables.

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = (req.body || {}) as ContactPayload;
  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const subject = (body.subject || '').trim();
  const message = (body.message || '').trim();
  const website = (body.website || '').trim();

  // Honeypot spam trap
  if (website !== '') {
    return res.status(400).json({ error: 'Spam detected.' });
  }

  // Server-side validation
  if (name.length < 2 || name.length > 120) {
    return res.status(400).json({ error: 'Please provide a valid name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (subject.length < 3 || subject.length > 160) {
    return res.status(400).json({ error: 'Please provide a valid subject.' });
  }
  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = (process.env.CONTACT_TO_EMAIL || 'lokeshpandey523@gmail.com').trim().toLowerCase();
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  if (!apiKey) {
    return res.status(503).json({
      error:
        'Email delivery is not configured yet (missing RESEND_API_KEY). Please email Lokeshpandey523@gmail.com directly.',
    });
  }

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!emailResponse.ok) {
      return res.status(502).json({
        error: 'Failed to deliver message via email provider. Please email directly.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({
      error: 'Internal server error while sending message. Please try again later.',
    });
  }
}
