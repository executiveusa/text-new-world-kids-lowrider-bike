import { NextResponse } from 'next/server';
import { campaign } from '@/config/campaign';

type SubmissionType = 'artist' | 'auction' | 'sponsor';

interface SubmissionPayload {
  type: SubmissionType;
  name: string;
  email: string;
  organization?: string;
  roleOrTier?: string;
  portfolioUrl?: string;
  notes?: string;
  companyWebsite?: string; // honeypot
}

const VALID_TYPES = new Set<SubmissionType>(['artist', 'auction', 'sponsor']);

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SubmissionPayload>;

    // Silent honeypot reject
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true, delivery: 'filtered' }, { status: 200 });
    }

    const type = body.type;
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const organization = (body.organization ?? '').trim().slice(0, 140);
    const roleOrTier = (body.roleOrTier ?? '').trim().slice(0, 140);
    const portfolioUrl = (body.portfolioUrl ?? '').trim().slice(0, 300);
    const notes = (body.notes ?? '').trim().slice(0, 2000);

    if (!type || !VALID_TYPES.has(type)) {
      return NextResponse.json({ error: 'Invalid form type.' }, { status: 400 });
    }
    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!isValidEmail(email) || email.length > 160) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const record = {
      type,
      name,
      email,
      organization,
      roleOrTier,
      portfolioUrl,
      notes,
      campaign: campaign.campaignName,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.SUBMISSIONS_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            error: `We could not deliver your submission right now. Please email ${campaign.contactEmail} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivery: 'webhook',
          message: `Received! Our Seattle build team will follow up at ${email}.`,
        },
        { status: 200 }
      );
    }

    // Honest fallback when no server webhook is configured yet (never fake server persistence)
    const subjectMap: Record<SubmissionType, string> = {
      artist: `[Artist Application] ${name} — NWK Lowrider Bike Build`,
      auction: `[Zeffy Auction Registry] ${name} — NWK Lowrider Bike Build`,
      sponsor: `[Local Sponsor Inquiry] ${name} — NWK Lowrider Bike Build`,
    };

    const mailBodyLines = [
      `Submission Type: ${type.toUpperCase()}`,
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization / Shop: ${organization}` : null,
      roleOrTier ? `Specialty / Interest: ${roleOrTier}` : null,
      portfolioUrl ? `Portfolio / Link: ${portfolioUrl}` : null,
      notes ? `\nNotes:\n${notes}` : null,
    ].filter(Boolean);

    const mailtoHref = `mailto:${campaign.contactEmail}?subject=${encodeURIComponent(
      subjectMap[type]
    )}&body=${encodeURIComponent(mailBodyLines.join('\n'))}`;

    return NextResponse.json(
      {
        ok: true,
        delivery: 'mailto_fallback',
        mailtoHref,
        message: `Your details are validated and ready to send to ${campaign.contactEmail}. Click below to open your email app with everything pre-filled.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: `Invalid request format. You can also email ${campaign.contactEmail} directly.` },
      { status: 400 }
    );
  }
}
