import { db, errorResponse } from '@/lib/server/db';
import { sendInquiryEmails, sendLater } from '@/lib/server/email';

// Blog can post cross-origin locally (localhost → 127.0.0.1:3000).
const blogOrigins = [
  'http://localhost',
  'http://127.0.0.1',
  'https://mycloudpulse.com',
  'https://www.mycloudpulse.com',
];

function withCors(request, response) {
  const origin = request.headers.get('origin');
  if (origin && blogOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }
  return response;
}

export async function OPTIONS(request) {
  return withCors(request, new Response(null, { status: 204 }));
}

export async function POST(request) {
  return withCors(request, await saveInquiry(request));
}

async function saveInquiry(request) {
  try {
    // JSON avoids Cloudflare 520 that empty multipart FormData can trigger.
    const body = await request.json();
    const text = (name) => String(body?.[name] ?? '').trim() || null;
    const full_name = text('full_name');
    const email = text('email');
    const country_code = text('country_code');
    const mobile = text('mobile');
    const budget = text('budget');
    const message = text('message');

    const [result] = await db().execute(
      `INSERT INTO cpb_contact_inquiries
        (full_name, email, country_code, mobile, budget, message, attachment_name, attachment_path,
         admin_email_status, user_email_status)
       VALUES (?, ?, ?, ?, ?, ?, NULL, NULL, 'pending', 'pending')`,
      [full_name, email, country_code, mobile, budget, message],
    );

    const inquiry = {
      id: result.insertId,
      full_name,
      email,
      country_code,
      mobile,
      budget,
      message,
      attachment_name: null,
      attachment_path: null,
    };

    sendLater(() => sendInquiryEmails(inquiry));
    return Response.json({ id: inquiry.id }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
