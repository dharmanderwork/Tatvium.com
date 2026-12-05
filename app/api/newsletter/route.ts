import { NextRequest, NextResponse } from 'next/server';
import { validateNewsletterEmail } from '@/lib/tatvium-utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const validation = validateNewsletterEmail(email);

    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, error: validation.error || 'Invalid email address.' },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        email,
        message: 'Thank you for subscribing to Tatvium insights and product updates.',
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your subscription right now. Please try again.' },
      { status: 400 },
    );
  }
}
