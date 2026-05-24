import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useTranslations } from '../lib/i18n';

export default function Home() {
  const { locale } = useRouter();
  const t = useTranslations(locale || 'en');
  return (
    <>
      <Head>
        <title>ACG Meat</title>
        <meta name="description" content="A studio for objects that hold a story. Hand-built unicates, made to order in Karlsruhe." />
      </Head>
      <Nav t={t.nav} />
      <section className="hero">
        {/* HERO IMAGE: place at public/images/hero.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero.jpg" alt="ACG Meat" className="hero-img" />
        <div className="hero-content">
          <div className="hero-studio">ACG Meat — Studio</div>
          <h1 className="hero-tagline">{t.home.tagline}</h1>
          <p className="hero-tagline2">{t.home.tagline2}</p>
          <p className="hero-tagline3">{t.home.tagline3}</p>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span>{t.home.scroll}</span>
        </div>
      </section>
      <section className="work-section">
        <div className="section-label">
          {t.home.indexLabel}<span>02 / {t.home.ongoing}</span>
        </div>
        <ul className="work-list">
          {t.home.works && (t.home as any).works ? (t.home as any).works.map((w: any) => (
            <li key={w.num}>
              <Link href={`/${w.page}`} className="work-item">
                <span className="work-num">{w.num}</span>
                <span className="work-name">{w.name}</span>
                <span className="work-meta">{w.meta}</span>
                <span className="work-arrow">→</span>
              </Link>
            </li>
          )) : (
            <>
              <li>
                <Link href="/lamp" className="work-item">
                  <span className="work-num">01</span>
                  <span className="work-name">topsix</span>
                  <span className="work-meta">Solid Oak · 2026</span>
                  <span className="work-arrow">→</span>
                </Link>
              </li>
              <li>
                <Link href="/vocal-booth" className="work-item">
                  <span className="work-num">02</span>
                  <span className="work-name">Vocal Booth</span>
                  <span className="work-meta">OSB · Foam · 2025</span>
                  <span className="work-arrow">→</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </section>
      <div className="studio-line">
        <span className="studio-tagline">{t.home.taglineStudio}</span>
        <Link href="/about" className="studio-link">{t.home.aboutLink}</Link>
      </div>
      <Footer t={t.footer} />
    </>
  );
}
