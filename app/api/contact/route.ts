import { NextRequest, NextResponse } from 'next/server';
import {
  buildWhatsAppUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormInput,
} from '@/lib/tatvium-utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const input: ContactFormInput = {
      name: typeof body?.name === 'string' ? body.name : '',
      email: typeof body?.email === 'string' ? body.email : '',
      phone: typeof body?.phone === 'string' ? body.phone : '',
      interest: typeof body?.interest === 'string' ? body.interest : '',
      company: typeof body?.company === 'string' ? body.company : '',
      message: typeof body?.message === 'string' ? body.message : '',
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, errors: validation.errors },
        { status: 400 },
      );
    }

    const formattedMessage = formatWhatsAppInquiryMessage(input);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);

    return NextResponse.json(
      {
        ok: true,
        formattedMessage,
        whatsappUrl,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
