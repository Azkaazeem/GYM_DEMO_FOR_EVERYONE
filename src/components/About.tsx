import React from 'react';
import { ShieldCheck, Users, Sparkles, LayoutGrid } from 'lucide-react';

interface AboutProps {
  t: (key: string) => string;
}

export const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--bg-main)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Text Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
              <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
              <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
                {t('about.kicker')}
              </span>
            </div>

            <h2
              className="font-hero"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginBottom: '1.2rem', lineHeight: 1 }}
            >
              {t('about.title')}
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '1rem', lineHeight: 1.6 }}>
              {t('about.desc1')}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
              {t('about.desc2')}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.2rem',
                }}
              >
                <ShieldCheck size={26} color="var(--primary)" style={{ marginBottom: '0.6rem' }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                  {t('about.f1Title')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t('about.f1Desc')}</p>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.2rem',
                }}
              >
                <Users size={26} color="var(--primary)" style={{ marginBottom: '0.6rem' }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                  {t('about.f2Title')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t('about.f2Desc')}</p>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.2rem',
                }}
              >
                <Sparkles size={26} color="var(--primary)" style={{ marginBottom: '0.6rem' }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                  {t('about.f3Title')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t('about.f3Desc')}</p>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.2rem',
                }}
              >
                <LayoutGrid size={26} color="var(--primary)" style={{ marginBottom: '0.6rem' }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                  {t('about.f4Title')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t('about.f4Desc')}</p>
              </div>
            </div>
          </div>

          {/* Image Showcase */}
          <div style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80"
              alt="Gym Interior"
              style={{
                width: '100%',
                height: '460px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '20px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-active)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.5rem',
                boxShadow: '0 15px 30px rgba(0,0,0,0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)',
                  color: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                }}
              >
                ★
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>Premier Co-Ed Facility</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700 }}>
                  Certified Trainers & Private Lockers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
