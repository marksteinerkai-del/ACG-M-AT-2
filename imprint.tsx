import Head from 'next/head';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

export default function Imprint() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  const im = t.imprint;
  return (
    <>
      <Head><title>{im.headline} — ACG Meat</title></Head>
      <Nav t={t.nav} />
      <div className="page-wrapper">
        <div className="page-header">
          <div className="page-label">{im.label}</div>
          <h1 className="page-headline">{im.headline}</h1>
        </div>
        <div className="tile-grid">
          {im.sections.map((s: any) => (
            <div key={s.num} className="tile">
              <div className="tile-num">{s.num}</div>
              <h2>{s.title}</h2>
              {s.isEmail
                ? <a href={`mailto:${s.text}`}>{s.text}</a>
                : <address>{s.text}</address>
              }
            </div>
          ))}
        </div>
        <Footer t={t.footer} />
      </div>
    </>
  );
}
