import React, { useMemo, useState } from 'react';
import { ChevronDown, QrCode, Zap, MapPin } from 'lucide-react';
import { HAPPENING_FEATURES, FEATURED_HUBS, ZONR_LINKS } from '../data/zonrData';

const TABS = ['All Features', 'For Drivers', 'For Hosts', 'EV Charging'];

export default function WhatsHappening({ onSelectFeature }) {
  const [activeTab, setActiveTab] = useState('All Features');
  const [sortBy, setSortBy] = useState('featured');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const base =
      activeTab === 'All Features'
        ? HAPPENING_FEATURES
        : HAPPENING_FEATURES.filter((item) => item.category === activeTab);

    const sorted = [...base].sort((a, b) => {
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      if (sortBy === 'za') return b.title.localeCompare(a.title);
      return a.sortOrder - b.sortOrder;
    });

    return showAll ? sorted : sorted.slice(0, 4);
  }, [activeTab, sortBy, showAll]);

  return (
    <>
      {/* SECTION 4: WHAT'S HAPPENING AT ZONR */}
      <section id="whats-happening" style={{ padding: '7vw 5vw 5vw', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <h2 className="title-section">WHAT&apos;S HAPPENING AT ZONR</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'rgba(50,44,44,0.7)' }}>Sort by</span>
              <div style={{ position: 'relative' }}>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort ZONR features"
                  style={{
                    appearance: 'none',
                    background: '#fff',
                    border: '1px solid rgba(50,44,44,0.2)',
                    borderRadius: '999px',
                    padding: '0.5rem 2.2rem 0.5rem 1.1rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--charcoal)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="featured">Featured</option>
                  <option value="az">Name A–Z</option>
                  <option value="za">Name Z–A</option>
                </select>
                <ChevronDown
                  size={14}
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '2rem',
              borderBottom: '1px solid rgba(50,44,44,0.12)',
              marginBottom: '2.5rem',
              overflowX: 'auto',
            }}
          >
            {TABS.map((tab) => {
              const isAct = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: isAct ? '3px solid var(--charcoal)' : '3px solid transparent',
                    padding: '0.75rem 0',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: isAct ? 'var(--charcoal)' : 'rgba(50,44,44,0.55)',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* 4-Column Dynamic Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '1.8rem',
            }}
            className="max-lg:!grid-cols-2 max-sm:!grid-cols-1"
          >
            {filtered.map((item) => (
              <div
                key={item.id}
                className="happening-card"
                onClick={() => onSelectFeature?.(item)}
              >
                <div className="happening-thumb">
                  <img src={item.image} alt={item.title} />
                  <div className="button-happening">LEARN MORE</div>
                </div>
                <div style={{ paddingTop: '1rem' }}>
                  <div className="subtitle-eyebrow" style={{ fontSize: '0.68rem', letterSpacing: '0.22em' }}>
                    {item.category}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.55rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--charcoal)',
                      marginTop: '0.25rem',
                      lineHeight: 1.08,
                    }}
                  >
                    {item.title}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(50,44,44,0.68)', marginTop: '0.3rem' }}>
                    {item.dateLabel}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="star-btn"
            >
              {showAll ? 'SHOW LESS' : 'VIEW ALL 8 CAPABILITIES'}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED HUBS & PARTNER LOCATIONS */}
      <section id="featured-hubs" style={{ padding: '4vw 5vw 7vw', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2.2rem',
            }}
          >
            <h2 className="title-section">FEATURED PARKING HUBS</h2>
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noreferrer"
              className="star-btn"
            >
              VIEW ALL ON PLATTZONR
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '1.5rem',
            }}
            className="max-lg:!grid-cols-2 max-sm:!grid-cols-1"
          >
            {FEATURED_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="store-card-box"
                onClick={() =>
                  onSelectFeature?.({
                    title: hub.name,
                    category: 'LIVE ZONR HUB',
                    dateLabel: `${hub.unit} · ${hub.rate}`,
                    image: './images/sec2-parking.jpg',
                    summary: `${hub.name} is active on the PlatzZonr marketplace in Vellore, Tamil Nadu. Reserve ahead, pay via UPI or eligible cash, and check in with your Booking QR.`,
                    highlights: [
                      `Rates: ${hub.rate}`,
                      'Instant ZNR Booking QR check-in',
                      'Find My Vehicle bay & GPS pin supported',
                    ],
                  })
                }
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.6rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      padding: '0.28rem 0.65rem',
                      borderRadius: '999px',
                      background: 'rgba(255, 167, 0, 0.14)',
                      color: '#b86e00',
                    }}
                  >
                    {hub.badge.includes('EV') ? <Zap size={11} /> : <QrCode size={11} />}
                    {hub.badge}
                  </span>
                  <MapPin size={15} style={{ color: 'rgba(50,44,44,0.4)' }} />
                </div>

                <div
                  className="store-logo-mark"
                  style={{
                    height: '64px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: hub.accent,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {hub.name}
                </div>

                <div style={{ marginTop: '1.25rem', borderTop: '1px solid rgba(50,44,44,0.08)', paddingTop: '0.85rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--charcoal)' }}>
                    {hub.rate}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(50,44,44,0.6)', marginTop: '0.2rem' }}>
                    {hub.unit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
