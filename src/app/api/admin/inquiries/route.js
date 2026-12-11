import { getAdmin } from '@/lib/server/auth';
import { db, errorResponse } from '@/lib/server/db';

const filters = {
  q: "CONCAT_WS(' ', full_name, email, country_code, mobile)",
  budget: 'budget',
  status: 'status',
};

export async function GET(request) {
  const email = getAdmin(request);
  if (!email) return Response.json({ error: 'Sign in to view inquiries.' }, { status: 401 });

  try {
    const params = request.nextUrl.searchParams;
    const page = Math.max(1, Number(params.get('page')) || 1);
    const limit = Math.min(100, Number(params.get('limit')) || 25);

    const where = [];
    const values = [];
    if (params.get('from')) {
      where.push('created_at >= ?');
      values.push(params.get('from'));
    }
    if (params.get('to')) {
      where.push('created_at < DATE_ADD(?, INTERVAL 1 DAY)');
      values.push(params.get('to'));
    }
    for (const [key, column] of Object.entries(filters)) {
      const term = params.get(key)?.trim();
      if (!term) continue;
      where.push(`${column} LIKE ?`);
      values.push(`%${term}%`);
    }

    const [rows] = await db().query(
      `SELECT id, full_name AS name, email, TRIM(CONCAT_WS(' ', country_code, mobile)) AS phone,
         budget, source, status, created_at AS createdAt, attachment_name AS attachmentName
       FROM cpb_contact_inquiries
       ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
       ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...values, limit + 1, (page - 1) * limit],
    );
    return Response.json({ email, inquiries: rows.slice(0, limit), page, hasMore: rows.length > limit });
  } catch (error) {
    return errorResponse(error);
  }
}
