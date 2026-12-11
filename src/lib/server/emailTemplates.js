import path from 'node:path';
import { SITE_URL } from '@/data/company';

const images = path.join(process.cwd(), 'public', 'images');
const logoCid = 'welcome-logo@mycloudpulse.com';
const profileUrl = 'https://tinyurl.com/MTPL-profile';
const reviews = [
  ['GoodFirms', 'https://www.goodfirms.co/', 'goodfirms-badge.png'],
  ['DesignRush', 'https://www.designrush.com/agency/profile/mycloudpulse-technology-pvt-ltd', 'designrush-badge.png'],
  ['TopDevelopers', 'https://www.topdevelopers.co/profile/cloud-pulse', 'top-developers-badge.png'],
].map(([platform, url, filename]) => ({ platform, url, filename, cid: `${filename}@mycloudpulse.com` }));

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function layout(title, subtitle, body, welcome = false) {
  const headerBackground = welcome ? '#edf5ff' : '#102340';
  const headerColor = welcome ? '#102340' : '#ffffff';
  const subtitleColor = welcome ? '#40516a' : '#d6e9ff';
  const logoSrc = welcome ? `cid:${logoCid}` : `${SITE_URL}/images/mycloudpulse-email-logo.png`;

  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1"></head>
  <body style="margin:0;background:#f1f5f9;color:#18243a;font:16px/1.6 Arial,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9">
  <tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border:1px solid #dce5ef">
  <tr><td align="center" bgcolor="${headerBackground}" style="padding:24px;background:${headerBackground};color:${headerColor}"><img src="${logoSrc}" width="180" alt="MyCloudPulse" style="display:block;max-width:100%;height:auto;color:${headerColor}"></td></tr>
  <tr><td align="${welcome ? 'center' : 'left'}" bgcolor="${headerBackground}" style="padding:${welcome ? '8px 20px 32px' : '28px'};color:${headerColor};background:${headerBackground}">
  <h1 style="margin:0 0 8px;font-size:28px;line-height:1.25">${title}</h1>
  <p style="margin:0;color:${subtitleColor}">${subtitle}</p></td></tr>
  <tr><td style="padding:${welcome ? '28px 16px 32px' : '28px'};overflow-wrap:anywhere">${body}</td></tr>
  <tr><td align="center" style="padding:20px;background:#eaf1f8;font-size:14px">
  <strong>MyCloudPulse Technology Pvt. Ltd.</strong><br>Your Technology Partner for Digital Transformation
  </td></tr></table></td></tr></table></body></html>`;
}

function detailRows(fields) {
  return `<table width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9">${fields.map(([label, value]) => `<tr>
    <th scope="row" align="left" style="padding:8px 12px;border-bottom:1px solid #dce5ef">${label}</th>
    <td style="padding:8px 12px;border-bottom:1px solid #dce5ef">${escapeHtml(value)}</td></tr>`).join('')}</table>`;
}

/** Inquiry details for the owner. */
export function inquiryOwnerEmail(inquiry) {
  const fields = [
    ['Name', inquiry.full_name], ['Email', inquiry.email],
    ['Phone', inquiry.mobile ? `${inquiry.country_code || ''} ${inquiry.mobile}`.trim() : '—'],
    ['Budget', inquiry.budget || '—'], ['Attachment', inquiry.attachment_name || '—'],
  ];
  return {
    subject: `New MyCloudPulse inquiry #${inquiry.id}`,
    text: [...fields.map(([label, value]) => `${label}: ${value}`), '', inquiry.message,
      '', 'Reply to contact the submitter.'].join('\n'),
    html: layout('New website inquiry', `Reference #${escapeHtml(inquiry.id)}`, `
      ${detailRows(fields)}
      <h2 style="margin:24px 0 8px;font-size:19px">Project brief</h2>
      <p style="margin:0">${escapeHtml(inquiry.message).replace(/\r\n?|\n/g, '<br>')}</p>
      <p style="margin:20px 0 0;color:#475569">Reply to this email to contact the submitter.</p>`),
  };
}

/** Welcome email for the person who sent the inquiry. */
export function inquiryWelcomeEmail(inquiry) {
  const title = 'Thank you for connecting with us!';
  const subtitle = 'Your next digital innovation starts here.';
  const intro = 'Thank you for reaching out to MyCloudPulse Technology. We appreciate your interest in our services and the opportunity to understand your business requirements.';
  const profile = 'Explore our capabilities, experience and service offerings.';
  const recognition = 'Explore client feedback and ratings across leading technology review platforms.';
  const cards = reviews.map(({ platform, url, cid }) => `
    <td width="33%" valign="top" style="padding:0 3px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f8fc;border:1px solid #dce5ef;border-top:3px solid #174ca0;border-radius:8px">
        <tr><td align="center" style="padding:14px 2px 12px;font-size:12px;line-height:1.4">
          <img src="cid:${cid}" width="72" alt="" style="display:block;width:72px;max-width:100%;height:auto;margin:0 auto 8px">
          <strong style="display:block;color:#102340">${platform}</strong>
          <span style="display:block;margin:7px 0;color:#935800;white-space:nowrap" aria-label="Five stars">★★★★★</span>
          <a href="${url}" aria-label="View more on ${platform}" style="display:inline-block;padding:4px 2px;color:#174ca0;font-weight:bold">View more</a>
        </td></tr>
      </table>
    </td>`).join('');

  return {
    subject: title,
    text: [title, subtitle, '', `Dear ${inquiry.full_name},`, '', intro, '', 'Get to know us better', profile,
      `View Company Profile → ${profileUrl}`, '', 'Our Client Reviews & Recognition', recognition,
      ...reviews.map(({ platform, url }) => `${platform} ★★★★★ — View more: ${url}`), '',
      'MyCloudPulse Technology Pvt. Ltd.', 'Your Technology Partner for Digital Transformation'].join('\n'),
    html: layout(title, subtitle, `
      <p style="margin:0 8px 10px;font-size:17px"><strong>Dear ${escapeHtml(inquiry.full_name)},</strong></p>
      <p style="margin:0 8px 24px;color:#40516a">${intro}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#edf5ff;border:1px solid #dae9fb;border-radius:10px">
      <tr><td align="center" style="padding:22px 14px"><h2 style="margin:0;color:#102340;font-size:20px">Get to know us better</h2>
      <p style="margin:6px 0 16px;color:#40516a">${profile}</p>
      <a href="${profileUrl}" style="display:inline-block;padding:11px 18px;background:#174ca0;border:1px solid #174ca0;border-radius:6px;color:#fff;text-decoration:none;font-size:14px;font-weight:bold">View Company Profile →</a>
      </td></tr></table>
      <h2 style="margin:28px 0 6px;text-align:center;color:#102340;font-size:21px;line-height:1.3">Our Client Reviews &amp; Recognition</h2>
      <p style="margin:0 6px 16px;text-align:center;color:#40516a;font-size:14px">${recognition}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed"><tr>${cards}</tr></table>`, true),
    attachments: [
      { filename: 'mycloudpulse-logo.png', path: path.join(images, 'mycloudpulse-email-logo-dark.png'), cid: logoCid },
      ...reviews.map(({ filename, cid }) => ({ filename, path: path.join(images, 'excellence', filename), cid })),
    ],
  };
}

/** Career application details for HR. */
export function careerHrEmail(application) {
  const fields = [
    ['Name', application.name], ['Email', application.email], ['Phone', application.phone],
    ['Role', application.post], ['Experience', application.experience_years ? `${application.experience_years} years` : '—'],
    ['Expected salary (INR)', application.expected_salary_inr ?? '—'],
    ['Current salary (INR)', application.current_salary_inr ?? '—'],
    ['LinkedIn', application.message || '—'],
  ];
  const adminUrl = `${SITE_URL}/cpadmin/careers?id=${application.id}`;
  return {
    subject: `New career application: ${application.post} - ${application.name}`,
    text: [...fields.map(([label, value]) => `${label}: ${value}`), '', `Full details: ${adminUrl}`].join('\n'),
    html: layout('New career application', `Application #${escapeHtml(application.id)}`, `
      ${detailRows(fields)}
      <p style="margin:20px 0 0"><a href="${adminUrl}" style="color:#174ca0;font-weight:bold">View in admin portal</a></p>
      <p style="margin:12px 0 0;color:#475569">The résumé is attached. Reply to this email to contact the applicant.</p>`),
  };
}
