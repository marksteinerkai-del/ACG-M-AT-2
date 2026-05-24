import Link from 'next/link';
interface FooterProps { t: { imprint: string } }
export default function Footer({ t }: FooterProps) {
  return (
    <footer>
      <ul className="foot-links">
        <li><Link href="/lamp">topsix</Link></li>
        <li><Link href="/vocal-booth">Vocal Booth</Link></li>
        <li><Link href="/imprint">{t.imprint}</Link></li>
      </ul>
      <span className="foot-copy">© 2026 ACG Meat</span>
      <span className="foot-copy">Karlsruhe / Global</span>
    </footer>
  );
}
