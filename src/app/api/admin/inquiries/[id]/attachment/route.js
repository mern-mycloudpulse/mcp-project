import { getAdmin } from '@/lib/server/auth';
import { db, errorResponse } from '@/lib/server/db';
import { downloadFile } from '@/lib/server/upload';

export async function GET(request, { params }) {
  if (!getAdmin(request)) return Response.json({ error: 'Sign in to download attachments.' }, { status: 401 });

  try {
    const { id } = await params;
    const [rows] = await db().execute(
      'SELECT attachment_name, attachment_path FROM cpb_contact_inquiries WHERE id = ?', [id],
    );
    const row = rows[0];
    if (!row?.attachment_path) return Response.json({ error: 'Attachment not found.' }, { status: 404 });
    return await downloadFile(row.attachment_path, row.attachment_name);
  } catch (error) {
    if (error.code === 'ENOENT') return Response.json({ error: 'Attachment not found.' }, { status: 404 });
    return errorResponse(error);
  }
}
