import React, { useState } from 'react';
import { CUTAWAY_ZONES, ZONR_LINKS } from '../data/zonrData';

export default function CutawayExplorer() {
  const [activeId, setActiveId] = useState(CUTAWAY_ZONES[0].id);
  const activeZone = CUTAWAY_ZONES.find((z) => z.id === activeId) || CUTAWAY_ZONES[0];

  return (
    <section
      id="navigate-3d"
      style={{
        position: 'relative',
        padding: '7vw 5vw',
        background: 'linear-gradient(180deg, #ffa700 0%, #f59a00 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Halftone Dot-Matrix Overlay */}
      <div
        className="halftone-dots"
        style={{ position: 'absolute', inset: 0, opacity: 0.45, pointerEvents: 'none' }}
      />

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            className="subtitle-eyebrow"
            style={{ color: 'rgba(255,255,255,0.88)', marginBottom: '0.5rem' }}
          >
            INTERACTIVE HUB ARCHITECTURE
          </div>
          <h2 className="title-section white">NAVIGATE ZONR IN 3D EXPERIENCE</h2>
        </div>

        {/* Horizontal Space Selector Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem 1.35rem',
            marginBottom: '2.5rem',
          }}
        >
          {CUTAWAY_ZONES.map((zone) => {
            const isAct = zone.id === activeId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveId(zone.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  opacity: isAct ? 1 : 0.6,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1rem, 1.3vw, 1.3rem)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  transition: 'opacity 0.3s ease',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    opacity: isAct ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                  }}
                />
                {zone.label}
              </button>
            );
          })}
        </div>

        {/* 3D Cutaway Model + Interactive Hotspots */}
        <div className="cutaway-stage">
          <img
            src="./images/sec7-3d-cutaway.jpg"
            alt="ZONR 3D Architectural Mobility Cutaway"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '24px',
              display: 'block',
            }}
          />

          {/* B2-B4 Smart Bays Pill */}
          <div className="cutaway-bays-pill">
            B2–B4 SMART BAYS · EV &amp; QR READY
          </div>

          {/* Interactive Hotspot Dots + Desktop Card Above Active Dot */}
          {CUTAWAY_ZONES.map((zone) => {
            const isAct = zone.id === activeId;
            return (
              <div
                key={zone.id}
                style={{
                  position: 'absolute',
                  left: zone.x,
                  top: zone.y,
                  transform: 'translate(-50%, -50%)',
                  zIndex: isAct ? 12 : 4,
                }}
              >
                {/* Desktop-only floating card directly above the clicked hotspot dot */}
                {isAct && (
                  <div key={zone.id} className="area-card-animate cutaway-desktop-card">
                    <div style={{ height: '115px', width: '100%', overflow: 'hidden' }}>
                      <img
                        src={zone.image}
                        alt={zone.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '1.15rem 1.25rem 1.25rem' }}>
                      <div className="subtitle-eyebrow" style={{ fontSize: '0.65rem' }}>
                        {zone.badge}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.6rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          color: 'var(--charcoal)',
                          marginTop: '0.2rem',
                          lineHeight: 1.05,
                        }}
                      >
                        {zone.title}
                      </h3>
                      <p className="paragraph" style={{ fontSize: '0.82rem', marginTop: '0.45rem', lineHeight: 1.45 }}>
                        {zone.description}
                      </p>
                      <a
                        href={ZONR_LINKS.playStore}
                        target="_blank"
                        rel="noreferrer"
                        className="star-btn solid-dark"
                        style={{ marginTop: '0.85rem', padding: '0.5rem 1rem', fontSize: '0.66rem' }}
                      >
                        EXPLORE IN PLATTZONR
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  aria-label={`Inspect ${zone.title}`}
                  onClick={() => setActiveId(zone.id)}
                  className={`point-item ${isAct ? 'is-active' : ''}`}
                  style={{ position: 'relative', left: 0, top: 0, transform: 'none', background: 'none', border: 'none' }}
                >
                  <div className="point-area">
                    <div className="point-dot" />
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile-only Clean Full-Width Card Below 3D Cutaway (no clipping!) */}
        <div key={activeZone.id} className="area-card-animate cutaway-mobile-card">
          <div style={{ height: '160px', width: '100%', overflow: 'hidden' }}>
            <img
              src={activeZone.image}
              alt={activeZone.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ padding: '1.25rem 1.35rem 1.4rem' }}>
            <div className="subtitle-eyebrow" style={{ fontSize: '0.68rem' }}>
              {activeZone.badge}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--charcoal)',
                marginTop: '0.2rem',
                lineHeight: 1.05,
              }}
            >
              {activeZone.title}
            </h3>
            <p className="paragraph" style={{ fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: 1.5 }}>
              {activeZone.description}
            </p>
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noreferrer"
              className="star-btn solid-dark"
              style={{ marginTop: '1rem', width: '100%', padding: '0.72rem 1rem', fontSize: '0.72rem' }}
            >
              EXPLORE IN PLATTZONR
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
