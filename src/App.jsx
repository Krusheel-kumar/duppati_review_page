import { ArrowUpRight, BadgeCheck, MapPin, Share2 } from 'lucide-react';
import { useState } from 'react';
import logoImg from '../images/32962.png';
import storeHeroImg from '../images/store-hero.jpg';
import IconResolver from './components/IconResolver';
import { DEFAULT_LINKS, DEFAULT_PROFILE } from './data/linksData';

export default function App() {
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2000);
  };

  const handleSharePage = async () => {
    const pageUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: DEFAULT_PROFILE.name,
          text: DEFAULT_PROFILE.tagline,
          url: pageUrl,
        });
        return;
      } catch {
        // Fallback to clipboard if share cancelled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(pageUrl);
      showToast('Page link copied!');
    } catch {
      showToast('Unable to copy link');
    }
  };

  return (
    <div className="app-shell">
      {/* Top Store Hero Banner */}
      <div className="hero-banner" aria-hidden="true">
        <img
          src={storeHeroImg}
          alt=""
          className="hero-banner-img"
          fetchpriority="high"
          decoding="async"
        />
      </div>

      <main className="container">
        {/* Ringed Pill Logo & Brand Header */}
        <section className="profile-card">
          <div className="logo-transparent-wrap">
            <img
              src={logoImg}
              alt={`${DEFAULT_PROFILE.name} Logo`}
              className="logo-transparent-img"
              fetchpriority="high"
              decoding="async"
            />
          </div>

          <div className="brand-divider" aria-hidden="true">
            <span className="brand-divider-line" />
            <span className="brand-divider-dot" />
            <span className="brand-divider-line" />
          </div>

          <div className="profile-name-row">
            <h1 className="profile-name">{DEFAULT_PROFILE.name}</h1>
            {DEFAULT_PROFILE.verified && (
              <span className="verified-badge" title="Verified Business">
                <BadgeCheck size={20} />
              </span>
            )}
          </div>

          <p className="profile-tagline">{DEFAULT_PROFILE.tagline}</p>

          <div className="profile-meta">
            <MapPin size={12.5} />
            <span>{DEFAULT_PROFILE.location}</span>
          </div>
        </section>

        {/* 2x2 Minimal Bento Grid */}
        <section className="bento-grid" aria-label="Essential links">
          {DEFAULT_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bento-card ${link.featured ? 'featured' : ''}`}
            >
              <div className="bento-top">
                <div className="bento-icon-box">
                  <IconResolver name={link.icon} size={25} />
                </div>
                <div className="bento-arrow" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </div>
              </div>

              <div className="bento-bottom">
                {link.badge ? (
                  <span className="bento-badge">{link.badge}</span>
                ) : null}
                <h2 className="bento-title">{link.title}</h2>
                {link.subtitle ? (
                  <p className="bento-subtitle">{link.subtitle}</p>
                ) : null}
              </div>
            </a>
          ))}
        </section>

        {/* Minimal Footer */}
        <footer className="footer">
          <button
            type="button"
            className="share-pill-btn"
            onClick={handleSharePage}
          >
            <Share2 size={14} />
            Share This Page
          </button>
          <p className="footer-copy">
            © {new Date().getFullYear()} {DEFAULT_PROFILE.name}
          </p>
          <p className="footer-credit">
            Created by{' '}
            <a
              href="https://krunnex.in"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              krunnex.in
            </a>
          </p>
        </footer>
      </main>

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
