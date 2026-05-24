import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

const BOOTH_PHOTOS = [
  '/images/booth-1.jpg',
  '/images/booth-2.jpg',
  '/images/booth-3.jpg',
  '/images/booth-4.jpg',
];

export default function VocalBooth() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  const b = t.booth;
  return (
    <>
      <Head><title>Vocal Booth — ACG Meat</title></Head>
      <Nav t={t.nav} />
      <div className="page-wrapper" style={{ paddingTop: '5rem' }}>
        {/* HERO: place at public/images/booth-hero.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/booth-hero.jpg" alt="Vocal Booth" className="work-hero-img" />
        <div style={{ padding: '1.5rem 2.5rem 0.5rem', borderBottom: '1px solid var(--border)' }}>
          <div className="page-label">{b.label}</div>
        </div>
        <div className="work-body">
          <div className="work-intro">
            <div className="work-year">{b.year}</div>
            <h1>{b.name}</h1>
            <div className="work-subtitle">{b.subtitle}</div>
            <p className="work-desc">{b.desc}</p>
          </div>
          <div className="work-specs">
            <table className="specs-table"><tbody>
              {b.specs.map(([k, v]) => (
                <tr key={k}><td>{k}</td><td>{v}</td></tr>
              ))}
            </tbody></table>
          </div>
          <div className="work-pricing">
            <div className="pricing-label">{locale === 'de' ? 'Preis' : 'Pricing'}</div>
            <div className="pricing-amount">{b.price}</div>
            <p className="pricing-text">{b.priceText}</p>
            <a href="mailto:marksteinerkai@gmail.com?subject=Vocal%20Booth%20enquiry" className="btn-pink">{b.reqBtn}</a>
          </div>
          <div className="work-disclaimer"><p>{b.disclaimer}</p></div>
        </div>
        <div className="photo-grid">
          {BOOTH_PHOTOS.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt={`Vocal Booth — ${i + 1}`} />
          ))}
        </div>
        <Link href={b.nextPath} className="next-link">{b.nextLabel}   {b.nextName} →</Link>
        <Footer t={t.footer} />
      </div>
    </>
  );
}
