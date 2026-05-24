import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

export default function Lamp() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  const l = t.lamp;
  return (
    <>
      <Head><title>topsix — ACG Meat</title></Head>
      <Nav t={t.nav} />
      <div className="page-wrapper" style={{ paddingTop: '5rem' }}>
        {/* HERO: place lamp photo at public/images/lamp-hero.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/lamp-hero.jpg" alt="topsix" className="work-hero-img" />
        <div style={{ padding: '1.5rem 2.5rem 0.5rem', borderBottom: '1px solid var(--border)' }}>
          <div className="page-label">{l.label}</div>
        </div>
        <div className="work-body">
          <div className="work-intro">
            <div className="work-year">{l.year}</div>
            <h1>{l.name}</h1>
            <div className="work-subtitle">{l.subtitle}</div>
            <p className="work-desc">{l.desc}</p>
          </div>
          <div className="work-specs">
            <table className="specs-table"><tbody>
              {l.specs.map(([k, v]) => (
                <tr key={k}><td>{k}</td><td>{v}</td></tr>
              ))}
            </tbody></table>
          </div>
          <div className="work-pricing">
            <div className="pricing-label">{locale === 'de' ? 'Preis' : 'Pricing'}</div>
            <div className="pricing-amount">{l.price}</div>
            <p className="pricing-text">{l.priceText}</p>
            <a href="mailto:marksteinerkai@gmail.com?subject=topsix%20enquiry" className="btn-pink">{l.reqBtn}</a>
          </div>
          <div className="work-disclaimer"><p>{l.disclaimer}</p></div>
        </div>
        <div className="archive-label">
          <div className="section-label">{l.archiveLabel}<span>{l.archiveCount}</span></div>
        </div>
        <div className="photo-grid">
          {/* PHOTOS: place at public/images/lamp-1.jpg through lamp-4.jpg */}
          {['lamp-1','lamp-2','lamp-3','lamp-4'].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/images/${n}.jpg`} alt={`topsix — ${n}`} />
          ))}
        </div>
        <Link href={l.nextPath} className="next-link">{l.nextLabel}   {l.nextName} →</Link>
        <Footer t={t.footer} />
      </div>
    </>
  );
}
