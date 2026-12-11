import { db, errorResponse } from '@/lib/server/db';
import { sendCareerEmail, sendLater } from '@/lib/server/email';
import { saveFile } from '@/lib/server/upload';

export async function POST(request) {
  try {
    const form = await request.formData();
    const text = (name) => String(form.get(name) || '').trim() || null;
    const name = text('name');
    const email = text('email');
    const phone = text('phone');
    const position = text('position');
    const linkedinUrl = text('linkedinUrl') ?? '';
    const experience = text('experience');
    const expectedSalary = text('expectedSalary');
    const currentSalary = text('currentSalary');

    const file = form.get('resume');
    const resume = file && typeof file !== 'string' && file.size ? await saveFile(file, 'career') : null;

    const [result] = await db().execute(
      `INSERT INTO cpb_career (name, email, phone, post, message, resume, resume_original_name,
         experience_years, expected_salary_inr, current_salary_inr, privacy_acknowledged_at, hr_email_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 'pending')`,
      [name, email, phone, position, linkedinUrl, resume?.key ?? '', resume?.name ?? null,
        experience, expectedSalary, currentSalary],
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
      resume: resume?.key ?? '',
      resume_original_name: resume?.name ?? null,
    };

    sendLater(() => sendCareerEmail(application));
    return Response.json({ id: application.id }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
