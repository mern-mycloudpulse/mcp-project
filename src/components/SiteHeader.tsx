import { fetchBlogMenu } from '@/lib/blogMenu';
import { Header } from '@/components/Header';

/** Server wrapper so Resources posts hydrate on hard loads (e.g. /thank-you). */
export async function SiteHeader() {
  const initialBlogMenu = await fetchBlogMenu();
  return <Header initialBlogMenu={initialBlogMenu} />;
}
