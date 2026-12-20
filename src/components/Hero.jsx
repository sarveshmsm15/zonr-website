import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { HERO_SLIDES, ZONR_LINKS } from '../data/zonrData';

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperRef, setSwiperRef] = useState(null);

  return (
    <section id="top" className="hero-section">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1100}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        loop
        onSwiper={setSwiperRef}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        style={{ width: '100%', height: '100%' }}
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <img
                src={slide.image}
                alt={slide.alt}
                className="hero-bg-img"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at center, rgba(16,14,18,0.28) 0%, rgba(16,14,18,0.68) 100%)',
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom fade into #f6f5f0 */}
      <div className="hero-bottom-fade" />

      {/* Centered Hero Copy */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 6,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 5vw',
          pointerEvents: 'none',
        }}
      >
        <div
          className="subtitle-eyebrow"
          style={{ color: 'var(--gold-light)', marginBottom: '0.8rem', letterSpacing: '0.35em' }}
        >
          WILDARION TECHNOLOGIES PRESENTS
        </div>
        <h1 className="title-hero">FIND YOUR ZONR</h1>
        <p
          className="paragraph white"
          style={{
            maxWidth: '580px',
            marginTop: '1rem',
            fontSize: 'clamp(0.95rem, 1.15vw, 1.15rem)',
          }}
        >
          Smart Parking. Seamless Journeys. Discover bays, charge your EV, and arrive with QR.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '2rem',
            pointerEvents: 'auto',
          }}
        >
          <a href="#download-app" className="star-btn outline-white">
            DOWNLOAD APK (32 MB)
          </a>
          <a
            href={ZONR_LINKS.playStore}
            target="_blank"
            rel="noreferrer"
            className="star-btn"
            style={{ background: '#fff', color: '#322c2c', borderColor: '#fff' }}
          >
            GET ON GOOGLE PLAY
          </a>
        </div>
      </div>

      {/* Bottom-left animated progress bars (matching .pagination-wo) */}
      <div className="hero-progress-wrap">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Slide ${idx + 1}: ${slide.label}`}
            onClick={() => swiperRef?.slideToLoop(idx)}
            className={`hero-progress-pill ${activeIndex === idx ? 'is-active' : ''}`}
          />
        ))}
      </div>
    </section>
  );
}
