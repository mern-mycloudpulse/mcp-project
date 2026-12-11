import { db, errorResponse } from '@/lib/server/db';
import { sendInquiryEmails, sendLater } from '@/lib/server/email';
import { saveFile } from '@/lib/server/upload';

// Local WordPress (http://localhost/blog) posts its inquiry forms here from another origin.
const blogOrigins = ['http://localhost', 'http://127.0.0.1'];

export async function POST(request) {
  const response = await saveInquiry(request);
  const origin = request.headers.get('origin');
  if (blogOrigins.includes(origin)) response.headers.set('Access-Control-Allow-Origin', origin);
  return response;
}

async function saveInquiry(request) {
  try {
    const form = await request.formData();
    const text = (name) => String(form.get(name) || '').trim() || null;
    const full_name = text('full_name');
    const email = text('email');
    const country_code = text('country_code');
    const mobile = text('mobile');
    const budget = text('budget');
    const message = text('message');

    const file = form.get('attachment');
    const attachment = file && typeof file !== 'string' && file.size ? await saveFile(file) : null;

    const [result] = await db().execute(
      `INSERT INTO cpb_contact_inquiries
        (full_name, email, country_code, mobile, budget, message, attachment_name, attachment_path,
         admin_email_status, user_email_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'pending')`,
      [full_name, email, country_code, mobile, budget, message,
        attachment?.name ?? null, attachment?.key ?? null],
    );

    const inquiry = {
      id: result.insertId,
      full_name,
      email,
      country_code,
      mobile,
      budget,
      message,
      attachment_name: attachment?.name ?? null,
      attachment_path: attachment?.key ?? null,
    };

    sendLater(() => sendInquiryEmails(inquiry));
    return Response.json({ id: inquiry.id }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
