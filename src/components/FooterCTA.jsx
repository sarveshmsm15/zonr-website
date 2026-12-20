import React, { useEffect, useState } from 'react';
import { ArrowUp, Phone, Mail, MapPin, Smartphone, Globe, X, CheckCircle2, Instagram } from 'lucide-react';
import { ZONR_LINKS } from '../data/zonrData';

export default function FooterCTA({ selectedFeature, onCloseFeature }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* SECTION 8: BRING YOUR JOURNEY TO LIFE */}
      <section
        id="footer-cta"
        style={{
          position: 'relative',
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '7vw 5vw',
          overflow: 'hidden',
          background: '#19161a',
        }}
      >
        <img
          src="./images/hero-day.jpg"
          alt="ZONR destination hub"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.52,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(255,167,0,0.22) 0%, rgba(25,22,26,0.58) 55%, rgba(255,167,0,0.85) 100%)',
          }}
        />
        <div
          className="halftone-dots"
          style={{ position: 'absolute', inset: 0, opacity: 0.38, pointerEvents: 'none' }}
        />

        <div style={{ position: 'relative', zIndex: 3, maxWidth: '760px' }}>
          <div className="subtitle-eyebrow" style={{ color: 'var(--gold-light)', marginBottom: '0.75rem' }}>
            ANDROID LIVE · WEB PORTAL READY
          </div>
          <h2 className="title-section white" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5.2rem)' }}>
            PARK SMARTER MOVE BETTER.
          </h2>
          <p className="paragraph white" style={{ marginTop: '1rem', maxWidth: '580px', marginInline: 'auto' }}>
            Download PlatzZonr (v1.0.0) on Google Play, explore the ZONR Web Portal, or partner your
            mall, office, or residential EV charger with Wildarion Technologies.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.2rem',
            }}
          >
            <a href={ZONR_LINKS.playStore} target="_blank" rel="noreferrer" className="star-btn outline-white">
              <Smartphone size={15} />
              GOOGLE PLAY STORE
            </a>
            <a
              href={ZONR_LINKS.webPortal}
              target="_blank"
              rel="noreferrer"
              className="star-btn"
              style={{ background: '#fff', color: '#322c2c', borderColor: '#fff' }}
            >
              <Globe size={15} />
              WILDARION · PLATTZONR
            </a>
          </div>
        </div>
      </section>

      {/* SPECTRUM GRADIENT FOOTER (exact #ffa700 -> #d04200 53% -> #83135a) */}
      <footer
        id="footer"
        style={{
          background: 'var(--spectrum)',
          color: '#ffffff',
          padding: '5vw 5vw 3.5vw',
          position: 'relative',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr 1fr',
            gap: '3rem',
            alignItems: 'start',
          }}
          className="max-lg:!grid-cols-1"
        >
          {/* Left: 8 Uppercase Links */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem 1.5rem' }}>
            {[
              { label: 'Our Story', href: '#welcome' },
              { label: 'Solutions', href: '#whats-happening' },
              { label: 'Every Level', href: '#levels' },
              { label: 'Spaces', href: '#spaces-accordion' },
              { label: '3D Experience', href: '#navigate-3d' },
              { label: 'Web Portal', href: ZONR_LINKS.webPortal, external: true },
              { label: 'Google Play', href: ZONR_LINKS.playStore, external: true },
              { label: 'Privacy Policy', href: ZONR_LINKS.privacy, external: true },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Center: Wordmark + Logo + Instagram + Tagline */}
          <div style={{ textAlign: 'center' }}>
            <img
              src="./images/zonr-logo.png"
              alt="ZONR Official Logo"
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '14px',
                margin: '0 auto 0.75rem',
                boxShadow: '0 10px 28px rgba(0,0,0,0.28)',
              }}
            />
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.2rem, 5vw, 4.6rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 0.95,
              }}
            >
              ZONR
            </div>
            <div style={{ fontSize: '0.92rem', opacity: 0.9, marginTop: '0.5rem' }}>
              Smart Parking. Seamless Journeys.
            </div>
            <div style={{ fontSize: '0.78rem', opacity: 0.78, marginTop: '0.35rem' }}>
              Founded by M. Sarvesh Maran &amp; Kavusik B. · Wildarion Technologies
            </div>
            <div style={{ marginTop: '1.15rem', display: 'flex', justifyContent: 'center' }}>
              <a
                href={ZONR_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="star-btn outline-white"
                style={{ padding: '0.55rem 1.25rem', fontSize: '0.7rem' }}
              >
                <Instagram size={15} />
                FOLLOW US ON INSTAGRAM (@ZONRAPP)
              </a>
            </div>
          </div>

          {/* Right: Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                opacity: 0.85,
              }}
            >
              CONTACT US
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.88rem' }}>
              <a href={`tel:${ZONR_LINKS.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={15} color="#FFC556" />
                <span>{ZONR_LINKS.phone}</span>
              </a>
              <a href={`mailto:${ZONR_LINKS.supportEmail}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={15} color="#FFC556" />
                <span>{ZONR_LINKS.supportEmail}</span>
              </a>
              <a href={`mailto:${ZONR_LINKS.founderEmail}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={15} color="#FFC556" />
                <span>{ZONR_LINKS.founderEmail}</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', opacity: 0.88 }}>
                <MapPin size={15} color="#FFC556" />
                <span>Vellore, Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            maxWidth: '1400px',
            margin: '3.2rem auto 0',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.78rem',
            opacity: 0.85,
          }}
        >
          <span>
            © 2026 ZONR ·{' '}
            <a
              href={ZONR_LINKS.wildarion}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 700 }}
            >
              Wildarion Technologies
            </a>
            . All Rights Reserved.
          </span>
          <span>PlatzZonr (com.parkspace.parkspace) · v1.0.0</span>
        </div>
      </footer>

      {/* Persistent Circular Scroll-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          style={{
            position: 'fixed',
            right: '1.75rem',
            bottom: '1.75rem',
            zIndex: 90,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: '#19161a',
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.2)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* Interactive Detail Modal */}
      {selectedFeature && (
        <div
          onClick={onCloseFeature}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(18, 15, 18, 0.72)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="area-card-animate"
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '580px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
            }}
          >
            <div style={{ position: 'relative', height: '220px' }}>
              <img
                src={selectedFeature.image}
                alt={selectedFeature.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                type="button"
                onClick={onCloseFeature}
                aria-label="Close modal"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.92)',
                  border: 'none',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={18} color="#322c2c" />
              </button>
            </div>
            <div style={{ padding: '2rem' }}>
              <div className="subtitle-eyebrow" style={{ fontSize: '0.7rem' }}>
                {selectedFeature.category} · {selectedFeature.dateLabel}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--charcoal)',
                  marginTop: '0.3rem',
                  lineHeight: 1.05,
                }}
              >
                {selectedFeature.title}
              </h3>
              <p className="paragraph" style={{ marginTop: '0.75rem', fontSize: '0.95rem' }}>
                {selectedFeature.summary}
              </p>

              {selectedFeature.highlights && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '1.25rem' }}>
                  {selectedFeature.highlights.map((pt) => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.88rem' }}>
                      <CheckCircle2 size={16} color="#00c83f" style={{ marginTop: '2px', shrink: 0 }} />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
                <a
                  href={ZONR_LINKS.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="star-btn solid-dark"
                >
                  GET ON GOOGLE PLAY
                </a>
                <a
                  href={ZONR_LINKS.webPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="star-btn"
                >
                  WEB PORTAL
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
