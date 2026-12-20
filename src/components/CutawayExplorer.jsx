import React, { useState } from 'react';
import { CUTAWAY_ZONES, ZONR_LINKS } from '../data/zonrData';

export default function CutawayExplorer() {
  const [activeId, setActiveId] = useState(CUTAWAY_ZONES[0].id);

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
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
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
            gap: '1.25rem',
            marginBottom: '3rem',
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
                  opacity: isAct ? 1 : 0.55,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  letterSpacing: '0.03em',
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

        {/* 3D Cutaway Model + Interactive Hotspots with Card Directly Above Clicked Dot */}
        <div
          style={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'visible',
            background: '#ffb82e',
            boxShadow: '0 28px 70px rgba(80, 42, 0, 0.28)',
            aspectRatio: '16 / 8.5',
            minHeight: '440px',
          }}
        >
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
          <div
            style={{
              position: 'absolute',
              left: '2rem',
              bottom: '2rem',
              background: 'rgba(20, 18, 20, 0.78)',
              backdropFilter: 'blur(10px)',
              color: '#fff',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              zIndex: 3,
            }}
          >
            B2–B4 SMART BAYS · EV &amp; QR READY
          </div>

          {/* Interactive Hotspot Dots + Floating Card Directly Above Active Dot */}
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
                {/* Card directly above the clicked hotspot dot */}
                {isAct && (
                  <div
                    key={zone.id}
                    className="area-card-animate"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      bottom: 'calc(100% + 14px)',
                      transform: 'translateX(-50%)',
                      width: 'min(320px, 80vw)',
                      background: '#ffffff',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      boxShadow: '0 22px 50px rgba(0, 0, 0, 0.28)',
                      pointerEvents: 'auto',
                    }}
                  >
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
      </div>
    </section>
  );
}
