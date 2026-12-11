/** True for the lead portal and any nested /cpadmin routes. */
export function isCpadminPath(pathname: string | null | undefined) {
  if (!pathname) return false;
  const path = pathname.split('?')[0]?.split('#')[0] || pathname;
  return path === '/cpadmin' || path.startsWith('/cpadmin/');
}
