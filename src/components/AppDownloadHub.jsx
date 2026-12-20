import React, { useState } from 'react';
import {
  Download,
  Smartphone,
  ShieldCheck,
  Instagram,
  Trash2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { ZONR_LINKS } from '../data/zonrData';

const APP_SPECS = [
  { label: 'App Name', value: 'PlatzZonr (ZONR)' },
  { label: 'Package ID', value: 'com.parkspace.parkspace' },
  { label: 'Version', value: 'v1.0.0 (Official Release)' },
  { label: 'Download Size', value: '32 MB · Android 7.0+' },
  { label: 'iOS Status', value: 'Not currently available for public download' },
  { label: 'Developer', value: 'M Kaushal Maran · Wildarion Technologies' },
];

const WORKFLOW_TABS = [
  {
    id: 'payments',
    title: 'UPI & Cash Settlements',
    points: [
      'Exact-total UPI transfer with bank-record verification (countdown does not auto-approve).',
      'Eligible Cash on Arrival: pay full total including service cost to the host upon QR scan.',
      'Host Settlement: service cost enters a weekly balance due the following Monday (IST), verified via bank reference.',
      'Platform Fee: disclosed transparently before payment. GST is not currently collected.',
    ],
  },
  {
    id: 'checkin',
    title: 'QR Check-In & Find My Vehicle',
    points: [
      'Confirmed bookings generate a unique Booking QR (e.g., ZNR-261122-00001) for host-confirmed arrival.',
      'Find My Vehicle: privately save Floor, Section, Bay number, a bay photo, and approximate GPS pin after check-in.',
      'Availability: live estimates are rechecked before booking confirmation (not a physical sensor guarantee).',
      'Rescheduling: request a new arrival date/time for the same duration; original slot stays reserved until host approves.',
    ],
  },
  {
    id: 'glossary',
    title: 'EV Charging & Policies',
    points: [
      'Measured EV energy is billed separately where supported, with recorded charging session logs.',
      'Shared Home EV Chargers operate subject to safety checks, metering, and property permissions.',
      'Data Safety: zero data shared with third parties, encrypted in transit, 30-day self-serve deletion.',
      'Support: +91 94459 30434 · zonr.support@gmail.com · Vellore, Tamil Nadu, India.',
    ],
  },
];

export default function AppDownloadHub() {
  const [activeWorkflow, setActiveWorkflow] = useState('payments');
  const [delEmail, setDelEmail] = useState('');
  const [delPhone, setDelPhone] = useState('');
  const [delReason, setDelReason] = useState('');
  const [delSubmitted, setDelSubmitted] = useState(false);

  const currentTab = WORKFLOW_TABS.find((t) => t.id === activeWorkflow) || WORKFLOW_TABS[0];

  const handleDeleteSubmit = (e) => {
    e.preventDefault();
    if (!delEmail.trim() || !delPhone.trim()) return;
    setDelSubmitted(true);
  };

  return (
    <section
      id="download-app"
      style={{
        padding: '7vw 5vw',
        background: 'linear-gradient(180deg, var(--surface) 0%, #ffffff 100%)',
        borderTop: '1px solid rgba(50, 44, 44, 0.08)',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '3.5rem',
          }}
        >
          <div>
            <div className="subtitle-eyebrow" style={{ marginBottom: '0.5rem' }}>
              OFFICIAL ANDROID RELEASE · v1.0.0
            </div>
            <h2 className="title-section">DOWNLOAD PLATTZONR &amp; APP GUIDE</h2>
          </div>
          <p className="paragraph" style={{ maxWidth: '520px' }}>
            Install the official Android app via Google Play or direct APK, inspect all payment &amp;
            QR check-in workflows, or manage your account data preferences.
          </p>
        </div>

        {/* Top Grid: APK Download Card + App Specifications */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.25fr 1fr',
            gap: '2.2rem',
            marginBottom: '3.5rem',
          }}
          className="max-lg:!grid-cols-1"
        >
          {/* Left: Direct APK + Play Store + QR */}
          <div
            style={{
              position: 'relative',
              borderRadius: '22px',
              padding: '2.5rem',
              background: 'linear-gradient(135deg, #1d1a1f 0%, #2e242d 60%, #441836 100%)',
              color: '#ffffff',
              overflow: 'hidden',
              boxShadow: '0 24px 56px rgba(32, 20, 30, 0.18)',
            }}
          >
            <div
              className="halftone-dots"
              style={{ position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none' }}
            />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.25rem',
                }}
              >
                <img
                  src="./images/zonr-logo.png"
                  alt="ZONR App Logo"
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '13px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
                  }}
                />
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 167, 0, 0.18)',
                    color: 'var(--gold-light)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Smartphone size={13} />
                  ANDROID 7.0+ · 32 MB
                </div>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  lineHeight: 1,
                }}
              >
                GET PLATTZONR ON YOUR PHONE
              </h3>
              <p className="paragraph white" style={{ marginTop: '0.85rem', maxWidth: '520px', fontSize: '0.95rem' }}>
                Find nearby parking, charge your EV, book hourly to monthly stays, and check in with
                your ZNR Booking QR code.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.85rem' }}>
                <a
                  href={ZONR_LINKS.apkDownload}
                  target="_blank"
                  rel="noreferrer"
                  className="star-btn"
                  style={{
                    background: 'var(--orange)',
                    borderColor: 'var(--orange)',
                    color: '#1d1a1f',
                  }}
                >
                  <Download size={15} />
                  DOWNLOAD APK (v1.0.0)
                </a>
                <a
                  href={ZONR_LINKS.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="star-btn outline-white"
                >
                  <Smartphone size={15} />
                  GOOGLE PLAY STORE
                </a>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255,255,255,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '0.82rem',
                  color: 'rgba(255,255,255,0.75)',
                }}
              >
                <Info size={16} color="#FFC556" style={{ shrink: 0 }} />
                <span>iPhone: the iOS version is not currently available for public download.</span>
              </div>
            </div>
          </div>

          {/* Right: App Specs & Data Safety */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '2.2rem',
              border: '1px solid rgba(50, 44, 44, 0.1)',
              boxShadow: '0 16px 40px rgba(50, 44, 44, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                }}
              >
                <span className="subtitle-eyebrow" style={{ fontSize: '0.72rem' }}>
                  APP SPECIFICATIONS
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: '#009930',
                  }}
                >
                  <ShieldCheck size={15} />
                  Encrypted in Transit
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {APP_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      paddingBottom: '0.65rem',
                      borderBottom: '1px solid rgba(50,44,44,0.08)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ color: 'rgba(50,44,44,0.62)', fontWeight: 700 }}>{spec.label}</span>
                    <span style={{ color: 'var(--charcoal)', fontWeight: 700, textAlign: 'right' }}>
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <a
                href={ZONR_LINKS.privacy}
                target="_blank"
                rel="noreferrer"
                className="star-btn"
                style={{ padding: '0.55rem 1.1rem', fontSize: '0.7rem' }}
              >
                PRIVACY POLICY
              </a>
              <a
                href={`mailto:${ZONR_LINKS.supportEmail}`}
                className="star-btn"
                style={{ padding: '0.55rem 1.1rem', fontSize: '0.7rem' }}
              >
                EMAIL SUPPORT
              </a>
              <a
                href={ZONR_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="star-btn"
                style={{ padding: '0.55rem 1.1rem', fontSize: '0.7rem' }}
              >
                <Instagram size={13} />
                FOLLOW ON INSTAGRAM
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Grid: Interactive Workflows + Account Deletion Request */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.25fr 1fr',
            gap: '2.2rem',
          }}
          className="max-lg:!grid-cols-1"
        >
          {/* Workflows & Glossary */}
          <div
            style={{
              background: 'var(--surface)',
              borderRadius: '22px',
              padding: '2.2rem',
              border: '1px solid rgba(50, 44, 44, 0.08)',
            }}
          >
            <div className="subtitle-eyebrow" style={{ fontSize: '0.72rem', marginBottom: '0.4rem' }}>
              TRANSPARENT OPERATIONS
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--charcoal)',
                marginBottom: '1.25rem',
              }}
            >
              HOW PAYMENTS, QR &amp; EV WORKFLOWS WORK
            </h3>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {WORKFLOW_TABS.map((t) => {
                const isAct = t.id === activeWorkflow;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveWorkflow(t.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(50,44,44,0.2)',
                      background: isAct ? 'var(--charcoal)' : '#ffffff',
                      color: isAct ? '#ffffff' : 'var(--charcoal)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {t.title}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {currentTab.points.map((pt) => (
                <div
                  key={pt}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.65rem',
                    fontSize: '0.92rem',
                    lineHeight: 1.5,
                    color: 'var(--charcoal)',
                  }}
                >
                  <CheckCircle2 size={17} color="#ffa700" style={{ marginTop: '3px', shrink: 0 }} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Account & Data Deletion Module */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '2.2rem',
              border: '1px solid rgba(50, 44, 44, 0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <Trash2 size={15} color="#d04200" />
              <span className="subtitle-eyebrow" style={{ fontSize: '0.72rem', color: 'var(--red)' }}>
                DATA CONTROL · 30-DAY SLA
              </span>
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--charcoal)',
                marginBottom: '0.65rem',
              }}
            >
              ACCOUNT &amp; DATA DELETION
            </h3>
            <p className="paragraph" style={{ fontSize: '0.86rem', marginBottom: '1.25rem' }}>
              Request permanent deletion of your PlatzZonr account and associated booking data
              within 30 days.
            </p>

            {delSubmitted ? (
              <div
                style={{
                  background: 'rgba(0, 200, 63, 0.1)',
                  border: '1px solid rgba(0, 200, 63, 0.35)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  fontSize: '0.9rem',
                  color: 'var(--charcoal)',
                }}
              >
                <strong>Deletion request prepared for {delEmail}.</strong> To complete verification,
                please send this request to{' '}
                <a
                  href={`mailto:${ZONR_LINKS.supportEmail}?subject=Account%20Deletion%20Request&body=Email:%20${encodeURIComponent(delEmail)}%0APhone:%20${encodeURIComponent(delPhone)}%0AReason:%20${encodeURIComponent(delReason)}`}
                  style={{ color: 'var(--purple)', fontWeight: 700, textDecoration: 'underline' }}
                >
                  {ZONR_LINKS.supportEmail}
                </a>
                .
              </div>
            ) : (
              <form onSubmit={handleDeleteSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <input
                  id="zonr-del-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Registered Email Address"
                  value={delEmail}
                  onChange={(e) => setDelEmail(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(50,44,44,0.2)',
                    fontSize: '0.88rem',
                  }}
                />
                <input
                  id="zonr-del-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Registered Phone Number (e.g. +91...)"
                  value={delPhone}
                  onChange={(e) => setDelPhone(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(50,44,44,0.2)',
                    fontSize: '0.88rem',
                  }}
                />
                <textarea
                  id="zonr-del-reason"
                  name="reason"
                  rows={2}
                  placeholder="Reason for deletion (optional)"
                  value={delReason}
                  onChange={(e) => setDelReason(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(50,44,44,0.2)',
                    fontSize: '0.88rem',
                    resize: 'vertical',
                  }}
                />
                <button type="submit" className="star-btn solid-dark" style={{ marginTop: '0.35rem' }}>
                  SUBMIT DELETION REQUEST
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
