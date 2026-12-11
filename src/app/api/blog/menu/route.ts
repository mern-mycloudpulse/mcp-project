import { NextResponse } from 'next/server';
import { fetchBlogMenu } from '@/lib/blogMenu';

export const dynamic = 'force-dynamic';

/**
 * Always return HTTP 200 JSON. A 502 from this route becomes Cloudflare's
 * branded Bad Gateway page and breaks the Resources mega menu in the header.
 */
export async function GET() {
  try {
    const payload = await fetchBlogMenu();
    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('[api/blog/menu] unexpected failure', error);
    return NextResponse.json(
      { featured: null, recent: [] },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
        },
      },
    );
  }
}
