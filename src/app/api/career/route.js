import { db, errorResponse } from '@/lib/server/db';
import { sendCareerEmail, sendLater } from '@/lib/server/email';

export async function POST(request) {
  try {
    const body = await request.json();
    const text = (name) => String(body?.[name] ?? '').trim() || null;
    const name = text('name');
    const email = text('email');
    const phone = text('phone');
    const position = text('position');
    const linkedinUrl = text('linkedinUrl') ?? '';
    const experience = text('experience');
    const expectedSalary = text('expectedSalary');
    const currentSalary = text('currentSalary');

    const [result] = await db().execute(
      `INSERT INTO cpb_career (name, email, phone, post, message, resume, resume_original_name,
         experience_years, expected_salary_inr, current_salary_inr, privacy_acknowledged_at, hr_email_status)
       VALUES (?, ?, ?, ?, ?, '', NULL, ?, ?, ?, CURRENT_TIMESTAMP, 'pending')`,
      [name, email, phone, position, linkedinUrl, experience, expectedSalary, currentSalary],
    );

    const application = {
      id: result.insertId,
      name,
      email,
      phone,
      post: position,
      message: linkedinUrl,
      experience_years: experience,
      expected_salary_inr: expectedSalary,
      current_salary_inr: currentSalary,
      resume: '',
      resume_original_name: null,
    };

    sendLater(() => sendCareerEmail(application));
    return Response.json({ id: application.id }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
