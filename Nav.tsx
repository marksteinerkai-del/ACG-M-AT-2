import Link from 'next/link';
import { useRouter } from 'next/router';

interface NavProps {
  t: { index: string; about: string; contact: string; imprint: string };
}

export default function Nav({ t }: NavProps) {
  const router = useRouter();
  const { pathname, locale } = router;
  const other = locale === 'de' ? 'en' : 'de';
  const isActive = (h: string) => h === '/' ? pathname === '/' : pathname.startsWith(h);
  return (
    <nav>
      <Link href="/" className="nav-logo">
        {/* LOGO: place your logo at public/images/logo.png */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="ACG Meat" />
      </Link>
      <ul className="nav-links">
        <li><Link href="/" className={isActive('/') ? 'active' : ''}>{t.index}</Link></li>
        <li><Link href="/about" className={isActive('/about') ? 'active' : ''}>{t.about}</Link></li>
        <li><Link href="/contact" className={isActive('/contact') ? 'active' : ''}>{t.contact}</Link></li>
        <li><Link href="/imprint" className={isActive('/imprint') ? 'active' : ''}>{t.imprint}</Link></li>
      </ul>
      <button className="lang-switch" onClick={() => router.push(router.asPath, router.asPath, { locale: other })}>
        {other.toUpperCase()}
      </button>
    </nav>
  );
}
