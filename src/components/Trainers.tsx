import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';

interface TrainersProps {
  t: (key: string) => string;
}

export const Trainers: React.FC<TrainersProps> = ({ t }) => {
  const trainers = [
    {
      id: 1,
      name: 'Alex Rivera',
      role: 'Head Strength & Biomechanics',
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      name: 'Sarah Khan',
      role: 'Female Strength & Mobility Specialist',
      img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      name: 'Marcus Vance',
      role: 'HIIT & Olympic Power Coach',
      img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      name: 'Elena Rostova',
      role: 'Pilates & Core Conditioning',
      img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section id="trainers" className="section-padding" style={{ backgroundColor: 'var(--bg-main)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('trainers.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.8rem' }}>
            {t('trainers.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('trainers.desc')}</p>
        </div>

        {/* Trainers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.8rem' }}>
          {trainers.map((coach) => (
            <div
              key={coach.id}
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                position: 'relative',
                transition: 'transform 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                <img
                  src={coach.img}
                  alt={coach.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '50%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1rem',
                    right: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    zIndex: 2,
                  }}
                >
                  <div>
                    <h4
                      className="font-hero"
                      style={{ fontSize: '1.4rem', color: '#ffffff', lineHeight: 1.1 }}
                    >
                      {coach.name}
                    </h4>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--primary)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {coach.role}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <a
                      href="#trainers"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      <Instagram size={13} />
                    </a>
                    <a
                      href="#trainers"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      <Linkedin size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
