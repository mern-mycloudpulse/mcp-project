import { getAdmin } from '@/lib/server/auth';
import { db, errorResponse } from '@/lib/server/db';

const filters = {
  q: "CONCAT_WS(' ', name, email, phone)",
  role: 'post',
  experience: 'experience_years',
};

export async function GET(request) {
  if (!getAdmin(request)) return Response.json({ error: 'Sign in to view career applications.' }, { status: 401 });

  try {
    const params = request.nextUrl.searchParams;
    const page = Math.max(1, Number(params.get('page')) || 1);
    const limit = Math.min(100, Number(params.get('limit')) || 25);

    const where = [];
    const values = [];
    if (params.get('id')) {
      where.push('id = ?');
      values.push(params.get('id'));
    }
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
      `SELECT id, name, email, phone, post, message, experience_years, preferred_location,
         expected_salary_inr, current_salary_inr, resume_original_name, created_at
       FROM cpb_career
       ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
       ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...values, limit + 1, (page - 1) * limit],
    );
    return Response.json({ applications: rows.slice(0, limit), hasMore: rows.length > limit });
  } catch (error) {
    return errorResponse(error);
  }
}
