import React from 'react';
import { DISCOVERY_CARDS, ZONR_LINKS } from '../data/zonrData';

export default function WelcomeDiscovery() {
  return (
    <>
      {/* SECTION 1: WELCOME TO ZONR */}
      <section
        id="welcome"
        style={{
          position: 'relative',
          padding: '6vw 5vw 4vw',
          background: 'var(--surface)',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <h2 className="title-rainbow" style={{ textAlign: 'center', marginBottom: '2.5vw' }}>
            WELCOME TO ZONR
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
              gap: '3vw',
              alignItems: 'center',
              marginBottom: '3vw',
            }}
            className="max-md:!grid-cols-1"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={ZONR_LINKS.webPortal} target="_blank" rel="noreferrer" className="star-btn">
                ABOUT ZONR
              </a>
              <span className="subtitle-eyebrow" style={{ letterSpacing: '0.22em' }}>
                LESS SEARCHING · MORE MOVING
              </span>
            </div>

            <p className="paragraph">
              Your all-in-one destination for smarter parking and EV mobility. Built by{' '}
              <strong>Wildarion Technologies</strong>, ZONR connects drivers, EV owners, and space
              hosts in one seamless ecosystem — from hourly mall stays to shared home chargers.
            </p>
          </div>
        </div>

        {/* Full-bleed lifestyle visual with soft edge fade */}
        <div
          style={{
            position: 'relative',
            maxWidth: '1440px',
            margin: '0 auto',
            borderRadius: '20px',
            overflow: 'hidden',
            aspectRatio: '16 / 7.5',
          }}
        >
          <img
            src="./images/sec1-lifestyle.jpg"
            alt="Urban drivers using ZONR inside a modern hub"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, var(--surface) 0%, transparent 18%, transparent 82%, var(--surface) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </section>

      {/* SECTION 2: ONE APP. ENDLESS MOBILITY. */}
      <section style={{ padding: '5vw 5vw 7vw', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <h2
            className="title-section"
            style={{ textAlign: 'center', marginBottom: '4vw' }}
          >
            ONE APP. ENDLESS MOBILITY.
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '2.4vw',
            }}
            className="max-md:!grid-cols-1 max-md:!gap-6"
          >
            {DISCOVERY_CARDS.map((card) => (
              <a key={card.id} href={card.href} className="sec-2-card">
                <img src={card.image} alt={card.title.replace('\n', ' ')} />
                <div className={card.overlayClass} />
                <div
                  style={{
                    position: 'absolute',
                    top: '2.4rem',
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    padding: '0 1.5rem',
                    zIndex: 2,
                  }}
                >
                  <div
                    className="subtitle-eyebrow"
                    style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.68rem', marginBottom: '0.5rem' }}
                  >
                    {card.subtitle}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 3.1vw, 3rem)',
                      fontWeight: 700,
                      lineHeight: 0.98,
                      textTransform: 'uppercase',
                      color: '#ffffff',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {card.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
