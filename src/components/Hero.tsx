import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ThemeColor } from '../types';

interface HeroProps {
  theme?: ThemeColor;
  onExploreCourses: () => void;
  onStartTraining: () => void;
  t: (key: string) => string;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCourses,
  onStartTraining,
  t,
}) => {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '72px',
        overflow: 'hidden',
      }}
    >
      {/* Background Gym Workout Video with High Visibility */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          zIndex: 0,
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 1,
            filter: 'brightness(0.95) contrast(1.05)',
          }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'var(--hero-overlay)',
          }}
        />
      </div>

      {/* Main Content (Responsive & Elegant) */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: '3.5rem',
          paddingBottom: '2.5rem',
          maxWidth: '1240px',
        }}
      >
        {/* Sub-headline / Kicker with horizontal line */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            marginBottom: '0.8rem',
          }}
        >
          <span
            style={{
              width: '35px',
              height: '3px',
              backgroundColor: 'var(--primary)',
              display: 'inline-block',
              borderRadius: '2px',
            }}
          />
          <span
            className="font-kicker"
            style={{
              color: 'var(--text-kicker)',
              letterSpacing: '0.18em',
              fontWeight: 800,
            }}
          >
            {t('hero.kicker')}
          </span>
        </div>

        {/* Hero Tall Condensed Headline */}
        <h1
          className="font-hero"
          style={{
            fontSize: 'clamp(3.2rem, 9vw, 8rem)',
            fontWeight: 900,
            lineHeight: 0.95,
            marginBottom: '1.2rem',
            letterSpacing: '0.02em',
            textShadow: '0 3px 18px rgba(0, 0, 0, 0.85)',
          }}
        >
          <span style={{ color: 'var(--hero-title-dark)', display: 'block' }}>
            {t('hero.title1')}
          </span>
          <span style={{ color: 'var(--primary)', display: 'block' }}>
            {t('hero.title2')}
          </span>
        </h1>

        {/* Description */}
        <p
          style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)',
            color: 'var(--text-muted)',
            maxWidth: '640px',
            marginBottom: '2rem',
            lineHeight: 1.6,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          {t('hero.desc')}
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={onStartTraining}
            className="btn btn-primary"
            style={{ padding: '0.9rem 2rem' }}
          >
            <span>{t('hero.btnStart')}</span>
            <ArrowRight size={18} />
          </button>
          <button
            onClick={onExploreCourses}
            className="btn btn-outline"
            style={{ padding: '0.9rem 2rem' }}
          >
            {t('hero.btnExplore')}
          </button>
        </div>

        {/* Live Metrics Row (Responsive grid: 4 cols on desktop, 2 cols on mobile) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
            gap: '1.5rem',
            marginTop: '3rem',
            maxWidth: '700px',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '1.5rem',
          }}
        >
          <div>
            <div className="font-hero" style={{ fontSize: '2.4rem', color: 'var(--primary)', lineHeight: 1 }}>
              3,500+
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {t('stat.members')}
            </div>
          </div>
          <div>
            <div className="font-hero" style={{ fontSize: '2.4rem', color: 'var(--primary)', lineHeight: 1 }}>
              24+
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {t('stat.trainers')}
            </div>
          </div>
          <div>
            <div className="font-hero" style={{ fontSize: '2.4rem', color: 'var(--primary)', lineHeight: 1 }}>
              150+
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {t('stat.equipment')}
            </div>
          </div>
          <div>
            <div className="font-hero" style={{ fontSize: '2.4rem', color: 'var(--primary)', lineHeight: 1 }}>
              60+
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {t('stat.classes')}
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Ticker Bar (Image 1) */}
      <div className="ticker-bar" aria-hidden="true">
        <div className="ticker-track">
          <span>NO EXCUSES • STRENGTH • FOCUS • PROGRESS • NO EXCUSES • STRENGTH • FOCUS • PROGRESS • NO EXCUSES • STRENGTH • FOCUS • PROGRESS • </span>
          <span>NO EXCUSES • STRENGTH • FOCUS • PROGRESS • NO EXCUSES • STRENGTH • FOCUS • PROGRESS • NO EXCUSES • STRENGTH • FOCUS • PROGRESS • </span>
        </div>
      </div>
    </section>
  );
};
