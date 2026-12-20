import React, { useState } from 'react';
import { ACCORDION_VENUES } from '../data/zonrData';

export default function VenueAccordion({ onSelectFeature }) {
  const [activeIdx, setActiveIdx] = useState(1); // SMART EV HUBS expanded by default like STAR THEATRE

  return (
    <section id="spaces-accordion" style={{ background: 'var(--surface)' }}>
      {/* Intro Header with Golden Gradient Transition */}
      <div
        style={{
          padding: '5vw 5vw 4vw',
          textAlign: 'center',
          background: 'linear-gradient(180deg, var(--surface) 0%, #fff2d4 65%, #ffd98a 100%)',
        }}
      >
        <div className="subtitle-eyebrow" style={{ marginBottom: '0.6rem' }}>
          ZONR ECOSYSTEM
        </div>
        <h2 className="title-section" style={{ marginBottom: '0.85rem' }}>
          FIND THE PERFECT SPACE
        </h2>
        <p className="paragraph" style={{ maxWidth: '620px', margin: '0 auto 2.5rem' }}>
          From commercial malls and office towers to private residential driveways and shared EV
          chargers — every space is connected in one marketplace.
        </p>

        {/* Oval-masked architectural centerpiece */}
        <div
          style={{
            width: '100%',
            maxWidth: '1120px',
            margin: '0 auto',
            borderRadius: '999px',
            overflow: 'hidden',
            aspectRatio: '16 / 9.2',
            boxShadow: '0 24px 60px rgba(50, 44, 44, 0.16)',
          }}
        >
          <img
            src="./images/sec3-atrium.jpg"
            alt="ZONR connected parking and retail architecture"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Horizontal Expandable Accordion (10% -> 70%) */}
      <div className="venue-card-wrap">
        {ACCORDION_VENUES.map((venue, idx) => {
          const isAct = activeIdx === idx;
          return (
            <div
              key={venue.id}
              onClick={() => setActiveIdx(idx)}
              className={`venue-card-item ${isAct ? 'is-active' : ''}`}
            >
              <img
                src={venue.image}
                alt={venue.name}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              {/* Color tint + Halftone dot overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: venue.tint,
                }}
              />
              <div
                className="halftone-dots"
                style={{ position: 'absolute', inset: 0, opacity: 0.55 }}
              />

              {/* Collapsed Rotated Title */}
              <div className="venue-rotated-title">{venue.name}</div>

              {/* Expanded Active Content */}
              <div
                className="venue-active-content"
                style={{
                  position: 'relative',
                  zIndex: 3,
                  height: '100%',
                  padding: '2.5rem 3vw',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.14)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                      borderRadius: '14px',
                      padding: '0.85rem 1.25rem',
                      color: '#fff',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1 }}>
                      {venue.capacity}
                    </div>
                    <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.85, marginTop: '0.2rem' }}>
                      FLEXIBLE TIER
                    </div>
                  </div>
                </div>

                <div style={{ maxWidth: '520px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: '#ffffff',
                      lineHeight: 0.98,
                    }}
                  >
                    {venue.name}
                  </h3>
                  <p className="paragraph white" style={{ marginTop: '0.75rem', fontSize: '0.96rem' }}>
                    {venue.description}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFeature?.({
                        title: venue.name,
                        category: 'ZONR SPACE TIER',
                        dateLabel: venue.capacity,
                        image: venue.image,
                        summary: venue.description,
                        highlights: [
                          'Transparent rates set by space & EV providers',
                          'QR check-in and UPI / cash workflows',
                          'Host & driver protection with 30-day data control',
                        ],
                      });
                    }}
                    className="star-btn outline-white"
                    style={{ marginTop: '1.35rem' }}
                  >
                    LEARN MORE
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
