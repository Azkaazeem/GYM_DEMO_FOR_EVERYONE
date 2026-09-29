import React from 'react';
import { Target, Users, Zap, Shield } from 'lucide-react';

interface BehindTheStudioProps {
  t: (key: string) => string;
}

export const BehindTheStudio: React.FC<BehindTheStudioProps> = ({ t }) => {
  return (
    <section className="section-padding tactical-grid-bg" style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        {/* Header matching Image 3 exactly */}
        <div style={{ maxWidth: '900px', marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
            <span style={{ width: '40px', height: '3px', backgroundColor: 'var(--primary)', display: 'inline-block' }} />
            <span className="font-kicker" style={{ color: 'var(--primary)', letterSpacing: '0.18em' }}>
              BEHIND THE STUDIO
            </span>
          </div>

          <h2
            className="font-hero"
            style={{
              fontSize: 'clamp(3rem, 7vw, 6.5rem)',
              lineHeight: 0.95,
              marginBottom: '1.4rem',
              letterSpacing: '0.02em',
            }}
          >
            <span style={{ color: 'var(--text-primary)' }}>PURPOSE OVER </span>
            <span style={{ color: 'var(--primary)' }}>HYPE.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              color: 'var(--text-muted)',
              maxWidth: '720px',
              lineHeight: 1.6,
            }}
          >
            The Muscles Studio is a premium training space for men and women where expert coaching, advanced equipment, and real community come first.
          </p>
        </div>

        {/* 4 Clean Glassmorphic Athletic Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
              <Target size={22} />
            </div>
            <h4 className="font-hero" style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Zero Gimmicks</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Precision resistance equipment, calibrated Olympic plates, and science-backed biomechanics for both men and women.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
              <Users size={22} />
            </div>
            <h4 className="font-hero" style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Inclusive Co-Ed Culture</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Respectful, uplifting environment with dedicated certified male and female master coaches.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
              <Zap size={22} />
            </div>
            <h4 className="font-hero" style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Progress Tracking</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Interactive digital workout board with 10 custom aesthetic styles to monitor your daily reps and sets.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
              <Shield size={22} />
            </div>
            <h4 className="font-hero" style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Sauna & Contrast Spa</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Post-workout infrared sauna suites and recovery contrast zones engineered for muscular repair.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
