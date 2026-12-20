import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { ArrowLeft, ArrowRight, ChevronUp, ChevronDown } from 'lucide-react';
import { ELEVATOR_LEVELS } from '../data/zonrData';

export default function ElevatorLevels({ onSelectFeature }) {
  const trackRef = useRef(null);
  const [doorProgress, setDoorProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [swiper, setSwiper] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScroll = rect.height - window.innerHeight;
      if (totalScroll <= 0) return;
      const raw = Math.min(1, Math.max(0, -rect.top / totalScroll));
      // Doors open completely by 55% of sticky track
      const openRatio = Math.min(1, raw / 0.55);
      setDoorProgress(openRatio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (index) => {
    const bounded = (index + ELEVATOR_LEVELS.length) % ELEVATOR_LEVELS.length;
    setActiveIdx(bounded);
    swiper?.slideTo(bounded);
  };

  const activeLevel = ELEVATOR_LEVELS[activeIdx];
  const overlayOpacity = Math.max(0, 1 - doorProgress * 1.45);

  return (
    <section id="levels" ref={trackRef} className="sec-3-track">
      <div className="sec-3-sticky">
        {/* Background Level Swiper */}
        <Swiper
          modules={[EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={600}
          allowTouchMove={false}
          onSwiper={setSwiper}
          style={{ width: '100%', height: '100%' }}
        >
          {ELEVATOR_LEVELS.map((lvl) => (
            <SwiperSlide key={lvl.id}>
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <img
                  src={lvl.image}
                  alt={lvl.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${1 + (1 - doorProgress) * 0.08})`,
                    transition: 'transform 0.2s linear',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(20,16,18,0.45) 0%, rgba(20,16,18,0.22) 50%, rgba(20,16,18,0.72) 100%)',
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Stainless Steel Elevator Doors (slide apart on scroll) */}
        <div
          className="lift-door lift-door-left"
          style={{
            transform: `translate3d(-${doorProgress * 100}%, 0, 0)`,
            pointerEvents: doorProgress > 0.85 ? 'none' : 'auto',
          }}
        />
        <div
          className="lift-door lift-door-right"
          style={{
            transform: `translate3d(${doorProgress * 100}%, 0, 0)`,
            pointerEvents: doorProgress > 0.85 ? 'none' : 'auto',
          }}
        />

        {/* Frosted Center Elevator Header (fades out as doors open) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 14,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 2rem',
            opacity: overlayOpacity,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              borderRadius: '18px',
              padding: '2.2rem 3rem',
              textAlign: 'center',
              maxWidth: '680px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '999px',
                background: 'rgba(0,0,0,0.45)',
                color: 'var(--orange)',
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                marginBottom: '1rem',
              }}
            >
              LEVEL {activeLevel.level} ▲
            </div>
            <h2 className="title-section white" style={{ textAlign: 'center' }}>
              DISCOVER WHAT&apos;S ON EVERY LEVEL
            </h2>
            <p className="paragraph white" style={{ marginTop: '0.75rem', fontSize: '0.95rem' }}>
              Scroll to step into the ZONR mobility hub — from basement bays to EV decks and AI.
            </p>
          </div>
        </div>

        {/* Revealed Floor Controls (visible once doors part) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            pointerEvents: doorProgress > 0.35 ? 'auto' : 'none',
            opacity: Math.min(1, Math.max(0, (doorProgress - 0.35) / 0.4)),
            transition: 'opacity 0.25s ease',
          }}
        >
          {/* Right-side Floating White Detail Card */}
          <div
            style={{
              position: 'absolute',
              right: '4.5vw',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 'min(390px, 88vw)',
              background: '#ffffff',
              borderRadius: '18px',
              padding: '2rem',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
            }}
          >
            <div className="subtitle-eyebrow" style={{ fontSize: '0.72rem' }}>
              LEVEL {activeLevel.level}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.1rem',
                fontWeight: 700,
                color: 'var(--charcoal)',
                textTransform: 'uppercase',
                lineHeight: 1.05,
                marginTop: '0.3rem',
              }}
            >
              {activeLevel.title}
            </h3>
            <p className="paragraph" style={{ marginTop: '0.75rem', fontSize: '0.92rem' }}>
              {activeLevel.description}
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '1.5rem',
                gap: '0.75rem',
              }}
            >
              <button
                type="button"
                onClick={() =>
                  onSelectFeature?.({
                    title: activeLevel.title,
                    category: `LEVEL ${activeLevel.level}`,
                    dateLabel: activeLevel.area,
                    image: activeLevel.image,
                    summary: activeLevel.description,
                    highlights: [
                      'Live availability estimates rechecked before booking',
                      'Instant ZNR QR code check-in on arrival',
                      'Supports Car (4W), Bike (2W) & EV where available',
                    ],
                  })
                }
                className="star-btn"
                style={{ padding: '0.68rem 1.35rem', fontSize: '0.72rem' }}
              >
                {activeLevel.cta}
              </button>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => goTo(activeIdx - 1)}
                  aria-label="Previous level"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid rgba(50,44,44,0.2)',
                    background: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIdx + 1)}
                  aria-label="Next level"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid rgba(50,44,44,0.2)',
                    background: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-Left Zone List */}
          <div
            className="hidden md:flex"
            style={{
              position: 'absolute',
              left: '4.5vw',
              bottom: '2.6rem',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            {ELEVATOR_LEVELS.map((lvl, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    opacity: isAct ? 1 : 0.55,
                    fontSize: '0.85rem',
                    fontWeight: isAct ? 700 : 400,
                    textAlign: 'left',
                    transition: 'opacity 0.25s ease',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: isAct ? 'var(--orange)' : 'transparent',
                      border: isAct ? 'none' : '1px solid rgba(255,255,255,0.6)',
                    }}
                  />
                  <span>{lvl.area}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom-Center Floor Group Pills */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '2.4rem',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '0.55rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {ELEVATOR_LEVELS.map((lvl, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  style={{
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(255,255,255,0.6)',
                    background: isAct ? '#ffffff' : 'rgba(0,0,0,0.28)',
                    color: isAct ? 'var(--charcoal)' : '#ffffff',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {lvl.group}
                </button>
              );
            })}
          </div>

          {/* Bottom-Right Up/Down Arrows */}
          <div
            className="hidden md:flex"
            style={{
              position: 'absolute',
              right: '4.5vw',
              bottom: '2.4rem',
              gap: '0.6rem',
            }}
          >
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Level Up"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.4)',
                background: 'rgba(0,0,0,0.35)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronUp size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Level Down"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.4)',
                background: 'rgba(0,0,0,0.35)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronDown size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
