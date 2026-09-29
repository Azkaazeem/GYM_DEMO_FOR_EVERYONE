import React from 'react';
import { Dumbbell, Instagram, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  t: (key: string) => string;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg-elevated)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '5.5rem 0 2rem 0',
        overflow: 'hidden',
      }}
    >
      {/* Huge Light Opacity Watermark across background */}
      <div
        style={{
          position: 'absolute',
          bottom: '-15px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-hero)',
          fontSize: 'clamp(4.5rem, 16vw, 13rem)',
          fontWeight: 900,
          color: 'var(--watermark-color)',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          lineHeight: 0.8,
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        THE MUSCLES STUDIO
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '3rem',
            marginBottom: '3.5rem',
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  backgroundColor: '#000',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                }}
              >
                <Dumbbell size={20} />
              </div>
              <span className="font-hero" style={{ fontSize: '1.4rem' }}>
                {t('nav.brandMain')} <span style={{ color: 'var(--primary)' }}>{t('nav.brandSub')}</span>
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.2rem' }}>
              High-performance co-ed fitness sanctuary built for both men and women. Unmatched coaching and empowering culture.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <a href="#home" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                <Instagram size={15} />
              </a>
              <a href="#home" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                <Facebook size={15} />
              </a>
              <a href="#home" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-kicker" style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Explore
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Co-Ed Philosophy</a>
              <a href="#classes" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Studio Classes</a>
              <a href="#board" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Workout Sticky Board</a>
              <a href="#trainers" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Elite Coaches</a>
              <a href="#pricing" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Membership Plans</a>
              <a href="#bmi" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>BMI Health Metric</a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-kicker" style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Operating Hours
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <div><strong>Mon – Fri:</strong> 5:30 AM – 11:30 PM</div>
              <div><strong>Saturday:</strong> 6:00 AM – 10:00 PM</div>
              <div><strong>Sunday:</strong> 7:00 AM – 9:00 PM</div>
              <div style={{ color: 'var(--primary)', fontWeight: 800, marginTop: '0.4rem' }}>
                ★ VIP Members: 24/7 Keycard Access
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-kicker" style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Stay Updated
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
              Receive weekly workout routines and healthy recipes directly to your inbox.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                type="email"
                placeholder="Enter email..."
                style={{
                  flexGrow: 1,
                  padding: '0.6rem 0.8rem',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-primary)',
                  outline: 'none',
                  fontSize: '0.85rem',
                }}
              />
              <button className="btn btn-primary" style={{ padding: '0.6rem 1rem', fontSize: '0.78rem' }}>
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>© 2026 The Muscles Studio. All Rights Reserved.</span>
          <span>Designed for Men & Women • Co-Ed Excellence</span>
        </div>
      </div>
    </footer>
  );
};
