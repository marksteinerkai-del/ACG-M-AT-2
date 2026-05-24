import Head from 'next/head';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

export default function Contact() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  const c = t.contact;
  return (
    <>
      <Head><title>Contact — ACG Meat</title></Head>
      <Nav t={t.nav} />
      <div className="page-wrapper">
        <div className="page-header">
          <div className="page-label">{c.label}</div>
          <h1 className="page-headline">{c.headline}</h1>
        </div>
        <div className="tile-grid">
          <div className="tile">
            <div className="tile-num">01</div>
            <h2>{c.emailLabel}</h2>
            <a href={`mailto:${c.email}`} style={{ color: 'var(--pink)', fontStyle: 'italic', fontSize: '1.05rem' }}>{c.email}</a>
          </div>
          <div className="tile">
            <div className="tile-num">02</div>
            <h2>{c.responseLabel}</h2>
            <p>{c.responseText}</p>
          </div>
          <div className="tile">
            <div className="tile-num">03</div>
            <h2>{c.locationLabel}</h2>
            <p>{c.locationText}</p>
          </div>
          <div className="tile">
            <div className="tile-num">04</div>
            <h2>{c.commissionLabel}</h2>
            <p>{c.commissionText}</p>
          </div>
          <div className="tile-cta">
            <a href={`mailto:${c.email}?subject=Unicate%20enquiry`} className="btn-pink">{c.writeBtn}</a>
          </div>
        </div>
        <Footer t={t.footer} />
      </div>
    </>
  );
}
