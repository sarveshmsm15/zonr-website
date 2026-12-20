import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, Smartphone, ExternalLink, MapPin, Zap, Car } from 'lucide-react';
import { ZONR_LINKS } from '../data/zonrData';

const MEGA_MENUS = {
  solutions: {
    eyebrow: 'ZONR SOLUTIONS',
    items: [
      { label: 'Smart Map Discovery', href: '#whats-happening', desc: 'Car 4W · Bike 2W · Live Bay Estimates' },
      { label: 'Charge While You Park', href: '#spaces-accordion', desc: 'Commercial & Shared Home EV Chargers' },
      { label: 'Host Your Space', href: '#navigate-3d', desc: 'Monetize Driveways & Unused Lots' },
      { label: 'ZONR AI Assistant', href: '#levels', desc: 'Ask Anything About Parking & Rates' },
    ],
    featuredTitle: 'FEATURED CAPABILITIES',
    featured: [
      {
        tag: 'FOR DRIVERS',
        title: 'QR Booking & Find My Vehicle',
        meta: 'Floor · Section · Bay · GPS Pin',
        image: './images/sec2-parking.jpg',
        href: '#whats-happening',
      },
      {
        tag: 'EV NETWORK',
        title: 'Shared Home EV Chargers',
        meta: 'Transparent Session & Energy Logs',
        image: './images/sec2-ev.jpg',
        href: '#spaces-accordion',
      },
    ],
  },
  spaces: {
    eyebrow: 'VENUE & PARKING TYPES',
    items: [
      { label: 'Malls & Retail Hubs', href: '#spaces-accordion', desc: 'Hourly & Daily Stays' },
      { label: 'Smart EV Hubs', href: '#spaces-accordion', desc: '24/7 Fast & Standard Charging' },
      { label: 'Office Towers', href: '#spaces-accordion', desc: 'Weekly & Monthly Commuter Passes' },
      { label: 'Home Driveways', href: '#spaces-accordion', desc: 'Peer-to-Peer Residential Bays' },
    ],
    featuredTitle: 'LIVE VELLORE & PARTNER HUBS',
    featured: [
      {
        tag: 'QR READY',
        title: 'MSK Parking & Max Speed Hub',
        meta: 'Car ₹20/hr · Bike ₹10/hr',
        image: './images/hero-day.jpg',
        href: '#featured-hubs',
      },
      {
        tag: 'COVERED BAYS',
        title: 'LK Parking & RMM Plaza',
        meta: 'Car ₹15/hr · Hourly to Monthly',
        image: './images/sec3-atrium.jpg',
        href: '#featured-hubs',
      },
    ],
  },
  app: {
    eyebrow: 'PLATTZONR ECOSYSTEM',
    items: [
      { label: 'Google Play Store', href: ZONR_LINKS.playStore, external: true, desc: 'com.parkspace.parkspace · v1.0.0' },
      { label: 'ZONR Web Portal', href: ZONR_LINKS.webPortal, external: true, desc: 'Docs, Support & Direct APK' },
      { label: 'Direct Android APK', href: ZONR_LINKS.apkDownload, external: true, desc: '32 MB · Android 7.0+' },
      { label: 'Privacy & Terms', href: ZONR_LINKS.privacy, external: true, desc: 'Zero Third-Party Data Sharing' },
    ],
    featuredTitle: 'AT A GLANCE',
    featured: [
      {
        tag: 'UPI & CASH',
        title: 'Verified Payment & Settlement',
        meta: 'Bank Review · Weekly Monday IST',
        image: './images/sec1-lifestyle.jpg',
        href: '#whats-happening',
      },
      {
        tag: 'NO INDOOR GPS NEEDED',
        title: 'Bay Photo + GPS Pin',
        meta: 'Private to Your Booking Account',
        image: './images/sec2-host.jpg',
        href: '#navigate-3d',
      },
    ],
  },
  about: {
    eyebrow: 'WILDARION TECHNOLOGIES',
    items: [
      { label: 'Our Story', href: '#welcome', desc: 'Smart Parking. Seamless Journeys.' },
      { label: '4-Stage Expansion', href: '#footer-cta', desc: 'Partner Network to Regional Scale' },
      { label: 'Founding Team', href: '#footer', desc: 'M. Sarvesh Maran & Kavusik B.' },
      { label: 'Contact Support', href: '#footer', desc: '+91 94459 30434 · Vellore, IN' },
    ],
    featuredTitle: 'BUILT BY WILDARION',
    featured: [
      {
        tag: 'VISION',
        title: 'Less Searching. More Moving.',
        meta: 'Connected Parking & EV Marketplace',
        image: './images/hero-day.jpg',
        href: '#welcome',
      },
      {
        tag: 'LIVE ON ANDROID',
        title: 'PlatzZonr v1.0.0',
        meta: 'Published on Google Play',
        image: './images/sec2-ev.jpg',
        href: ZONR_LINKS.playStore,
        external: true,
      },
    ],
  },
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveBays, setLiveBays] = useState(812);
  const [timeStr, setTimeStr] = useState('LIVE');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setLiveBays((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(780, Math.min(845, prev + delta));
      });
    };
    updateClock();
    const id = setInterval(updateClock, 8000);
    return () => clearInterval(id);
  }, []);

  const currentMenu = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <>
      <header
        className={`star-header ${scrolled ? 'is-scrolled' : ''} ${activeMenu ? 'has-open-menu' : ''}`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="header-inner">
          {/* Brand Lockup */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="ZONR Home">
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#FFA700" />
              <path
                d="M9 11H27L13 25H27"
                stroke="#322C2C"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24.5" cy="11" r="2.2" fill="#83135A" />
            </svg>
            <div className="flex flex-col leading-none">
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.55rem',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  color: '#fff',
                }}
              >
                ZONR
              </span>
              <span
                style={{
                  fontSize: '0.55rem',
                  letterSpacing: '0.24em',
                  color: 'rgba(255,255,255,0.72)',
                  textTransform: 'uppercase',
                }}
              >
                PLATTZONR
              </span>
            </div>
          </a>

          {/* Center Nav */}
          <nav className="hidden lg:flex header-nav">
            {[
              { key: 'solutions', label: 'Solutions', hasDrop: true },
              { key: 'spaces', label: 'Spaces', hasDrop: true },
              { key: 'drivers', label: 'Drivers', href: '#whats-happening' },
              { key: 'hosts', label: 'Hosts', href: '#spaces-accordion' },
              { key: 'app', label: 'App', hasDrop: true },
              { key: 'about', label: 'About', hasDrop: true },
            ].map((item) =>
              item.hasDrop ? (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveMenu(item.key)}
                  onClick={() => setActiveMenu(activeMenu === item.key ? null : item.key)}
                  className={`nav-item-btn ${activeMenu === item.key ? 'is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={13} className="nav-chevron" />
                </button>
              ) : (
                <a
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => setActiveMenu(null)}
                  className="nav-item-btn"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Right Live Parking Pill + CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex available-container">
              <span className="available-dot" />
              <span className="p-badge">P</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#fff',
                  textTransform: 'uppercase',
                }}
              >
                {liveBays} BAYS / {timeStr}
              </span>
            </div>

            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex star-btn outline-white"
              style={{ padding: '0.58rem 1.25rem', fontSize: '0.7rem' }}
            >
              <Smartphone size={13} />
              GET APP
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white bg-transparent border-0"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <div className={`mega-dropdown ${currentMenu ? 'is-open' : ''}`}>
          {currentMenu && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(260px, 1fr) 2fr',
                gap: '3rem',
                maxWidth: '1380px',
                margin: '0 auto',
              }}
            >
              <div>
                <div className="subtitle-eyebrow" style={{ marginBottom: '1rem' }}>
                  {currentMenu.eyebrow}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {currentMenu.items.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      onClick={() => setActiveMenu(null)}
                      className="mega-tab-link"
                    >
                      <span style={{ color: 'var(--orange)', fontSize: '1.1rem' }}>»</span>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          {link.label}
                          {link.external && <ExternalLink size={13} />}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.78rem',
                            fontWeight: 400,
                            letterSpacing: '0.02em',
                            color: 'rgba(255,255,255,0.58)',
                            textTransform: 'none',
                          }}
                        >
                          {link.desc}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="subtitle-eyebrow" style={{ marginBottom: '1rem', color: 'rgba(255,255,255,0.55)' }}>
                  {currentMenu.featuredTitle}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1.5rem' }}>
                  {currentMenu.featured.map((card) => (
                    <a
                      key={card.title}
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noreferrer' : undefined}
                      onClick={() => setActiveMenu(null)}
                      className="happening-card"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '14px',
                        padding: '0.85rem',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      <div className="happening-thumb" style={{ aspectRatio: '16 / 9', marginBottom: '0.85rem' }}>
                        <img src={card.image} alt={card.title} />
                      </div>
                      <div className="subtitle-eyebrow" style={{ fontSize: '0.68rem' }}>
                        {card.tag}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.35rem',
                          fontWeight: 700,
                          color: '#fff',
                          textTransform: 'uppercase',
                          marginTop: '0.2rem',
                        }}
                      >
                        {card.title}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', marginTop: '0.15rem' }}>
                        {card.meta}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 98,
            background: '#19161a',
            color: '#fff',
            padding: '5.5rem 2rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Smart Solutions', href: '#whats-happening', icon: Car },
              { label: 'Spaces & Levels', href: '#levels', icon: MapPin },
              { label: 'EV Network', href: '#spaces-accordion', icon: Zap },
              { label: '3D Experience', href: '#navigate-3d', icon: MapPin },
            ].map((m) => (
              <a
                key={m.label}
                href={m.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.1rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  paddingBottom: '0.75rem',
                }}
              >
                {m.label}
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noreferrer"
              className="star-btn"
              style={{ background: '#fff', color: '#322c2c', borderColor: '#fff' }}
            >
              Download PlatzZonr
            </a>
            <a
              href={ZONR_LINKS.webPortal}
              target="_blank"
              rel="noreferrer"
              className="star-btn outline-white"
            >
              Open ZONR Web Portal
            </a>
          </div>
        </div>
      )}
    </>
  );
}
