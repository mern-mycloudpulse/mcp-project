import nodemailer from 'nodemailer';
import { db } from './db';
import { careerHrEmail, inquiryOwnerEmail, inquiryWelcomeEmail } from './emailTemplates';
import { filePath } from './upload';

let transport;

function send(options) {
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transport.sendMail({
    from: { name: process.env.SMTP_FROM_NAME || 'MyCloudPulse', address: process.env.SMTP_FROM },
    ...options,
  });
}

async function mark(table, column, id, status) {
  await db().execute(`UPDATE ${table} SET ${column} = ? WHERE id = ?`, [status, id]);
}

/** Owner + welcome emails for one saved inquiry. */
export async function sendInquiryEmails(inquiry) {
  const visitor = { name: inquiry.full_name, address: inquiry.email };
  try {
    await send({
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: visitor,
      ...inquiryOwnerEmail(inquiry),
      attachments: inquiry.attachment_path
        ? [{ filename: inquiry.attachment_name, path: filePath(inquiry.attachment_path) }]
        : [],
    });
    await mark('cpb_contact_inquiries', 'admin_email_status', inquiry.id, 'sent');
  } catch (error) {
    console.error(`[email] inquiry #${inquiry.id} admin failed:`, error.message);
    await mark('cpb_contact_inquiries', 'admin_email_status', inquiry.id, 'failed').catch(() => {});
  }
  try {
    await send({
      to: visitor,
      replyTo: process.env.CONTACT_TO_EMAIL,
      ...inquiryWelcomeEmail(inquiry),
    });
    await mark('cpb_contact_inquiries', 'user_email_status', inquiry.id, 'sent');
  } catch (error) {
    console.error(`[email] inquiry #${inquiry.id} welcome failed:`, error.message);
    await mark('cpb_contact_inquiries', 'user_email_status', inquiry.id, 'failed').catch(() => {});
  }
}

/** HR email for one saved career application. */
export async function sendCareerEmail(application) {
  try {
    await send({
      to: process.env.CAREER_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
      replyTo: { name: application.name, address: application.email },
      ...careerHrEmail(application),
      attachments: application.resume
        ? [{ filename: application.resume_original_name || 'resume.pdf', path: filePath(application.resume, 'career') }]
        : [],
    });
    await mark('cpb_career', 'hr_email_status', application.id, 'sent');
  } catch (error) {
    console.error(`[email] career #${application.id} HR failed:`, error.message);
    await mark('cpb_career', 'hr_email_status', application.id, 'failed').catch(() => {});
  }
}

/** Fire-and-forget after the HTTP response (long-running Node / pm2). */
export function sendLater(task) {
  setImmediate(() => {
    Promise.resolve()
      .then(task)
      .catch((error) => console.error('[email] background send failed:', error.message));
  });
}
