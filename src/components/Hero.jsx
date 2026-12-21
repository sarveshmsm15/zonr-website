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
                    'linear-gradient(180deg, rgba(16,14,18,0.58) 0%, rgba(16,14,18,0.22) 45%, rgba(16,14,18,0.65) 100%)',
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom fade into #f6f5f0 */}
      <div className="hero-bottom-fade" />

      {/* Top-positioned Stepped/Slanting Title + Bottom Floating CTAs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 6,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 'clamp(5.2rem, 11vh, 8.5rem) 5vw clamp(4.5rem, 9vh, 6.5rem)',
          pointerEvents: 'none',
        }}
      >
        {/* Upper Block: Eyebrow + Stepped/Slanting FIND / YOUR / ZONR */}
        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
          <div
            className="subtitle-eyebrow"
            style={{
              color: 'var(--gold-light)',
              marginBottom: '0.65rem',
              letterSpacing: '0.32em',
              textAlign: 'left',
            }}
          >
            WILDARION TECHNOLOGIES PRESENTS
          </div>

          <h1 className="title-hero hero-stepped-title" aria-label="FIND YOUR ZONR">
            <span className="step-1">FIND</span>
            <span className="step-2">YOUR</span>
            <span className="step-3">ZONR</span>
          </h1>
        </div>

        {/* Lower Floating Block: Subtitle + Bottom Floating CTAs */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1.1rem',
            width: '100%',
          }}
        >
          <p
            className="paragraph white"
            style={{
              maxWidth: '720px',
              fontSize: 'clamp(0.92rem, 1.1vw, 1.12rem)',
              textShadow: '0 2px 14px rgba(0,0,0,0.6)',
            }}
          >
            Smart Parking. Seamless Journeys. Discover bays, charge your EV, and arrive with QR.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.85rem',
              pointerEvents: 'auto',
            }}
          >
            <a
              href="#download-app"
              className="star-btn outline-white"
              style={{
                background: 'rgba(25, 22, 26, 0.74)',
                borderColor: 'rgba(255, 255, 255, 0.85)',
                color: '#ffffff',
              }}
            >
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
