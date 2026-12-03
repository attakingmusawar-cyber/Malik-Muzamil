import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const errors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      errors.name = 'Please enter your full name (2–100 characters).';
    }

    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      errors.email = 'Please enter a valid email address.';
    }

    if (subject.length < 3 || subject.length > 150) {
      errors.subject = 'Please enter a subject (3–150 characters).';
    }

    if (message.length < 10 || message.length > 3000) {
      errors.message = 'Please enter a message (10–3000 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    // No external SMTP or transactional email API key is configured in this workspace.
    // Return honest validation confirmation with a ready-to-send mailto payload so
    // the visitor can dispatch directly via their mail client without pretending delivery.
    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    const mailtoUrl = `mailto:muzmailmalik19@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    return NextResponse.json({
      ok: true,
      deliveredExternally: false,
      message:
        'Your inquiry has been validated. Automated email relay is not configured on this server—use the direct email button below to send via your mail app, or reach Muzamil directly at muzmailmalik19@gmail.com.',
      mailtoUrl,
      formattedText: `To: muzmailmalik19@gmail.com\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${message}`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Unable to process request. Please check your input and try again.',
      },
      { status: 400 }
    );
  }
}
