import { getAdmin } from '@/lib/server/auth';
import { db, errorResponse } from '@/lib/server/db';
import { downloadFile } from '@/lib/server/upload';

export async function GET(request, { params }) {
  if (!getAdmin(request)) return Response.json({ error: 'Sign in to download résumés.' }, { status: 401 });

  try {
    const { id } = await params;
    const [rows] = await db().execute('SELECT resume, resume_original_name FROM cpb_career WHERE id = ?', [id]);
    const row = rows[0];
    if (!row?.resume) return Response.json({ error: 'Résumé not found.' }, { status: 404 });
    return await downloadFile(row.resume, row.resume_original_name || row.resume, 'career');
  } catch (error) {
    if (error.code === 'ENOENT') return Response.json({ error: 'Résumé not found.' }, { status: 404 });
    return errorResponse(error);
  }
}
