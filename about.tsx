import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

export default function About() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  const a = t.about;
  return (
    <>
      <Head><title>About — ACG Meat</title></Head>
      <Nav t={t.nav} />
      <div className="page-wrapper">
        <div className="page-header">
          <div className="page-label">{a.label}</div>
          <h1 className="page-headline">{a.headline}</h1>
        </div>
        <div className="tile-grid">
          {a.sections.map((s) => (
            <div key={s.num} className="tile">
              <div className="tile-num">{s.num}</div>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          ))}
          <div className="tile-cta">
            <a href="mailto:marksteinerkai@gmail.com?subject=Unicate%20enquiry" className="btn-pink">{a.writeBtn}</a>
          </div>
        </div>
        <Footer t={t.footer} />
      </div>
    </>
  );
}
