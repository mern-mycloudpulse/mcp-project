import type { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';

export function SiteLink({ href, ...props }: ComponentPropsWithoutRef<'a'> & { href: string }) {
  const isExternal =
    href === '/blog' ||
    href.startsWith('/blog/') ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//');

  if (isExternal) {
    return <a href={href} {...props} />;
  }

  return <Link href={href} {...props} />;
}
