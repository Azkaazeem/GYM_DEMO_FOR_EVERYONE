import React, { useState } from 'react';
import { Clock, Flame, Users } from 'lucide-react';

interface ClassesProps {
  t: (key: string) => string;
}

export const Classes: React.FC<ClassesProps> = ({ t }) => {
  const [filter, setFilter] = useState<'all' | 'strength' | 'hiit' | 'mobility'>('all');

  const classesData = [
    {
      id: 1,
      category: 'strength',
      title: 'Powerlifting & Hypertrophy',
      desc: 'Compound movements, barbell mechanics, and muscle-building splits for all levels.',
      duration: '60 Mins',
      calories: '550+ Kcal',
      badge: 'Strength',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      category: 'hiit',
      title: 'High-Intensity Inferno',
      desc: 'Calorie-shredding circuit training designed to elevate endurance and burn fat fast.',
      duration: '45 Mins',
      calories: '700+ Kcal',
      badge: 'HIIT Burn',
      img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      category: 'mobility',
      title: 'Dynamic Yoga & Core Flow',
      desc: 'Flexibility, deep mobility, posture correction, and breath control in a zen studio.',
      duration: '50 Mins',
      calories: '320+ Kcal',
      badge: 'Zen Core',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      category: 'hiit',
      title: 'Boxing & Kick Conditioning',
      desc: 'Hand-eye coordination, agility, and heavy bag striking for peak athletic stamina.',
      duration: '55 Mins',
      calories: '650+ Kcal',
      badge: 'Cardio Strike',
      img: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 5,
      category: 'strength',
      title: 'Co-Ed Athletic Bootcamps',
      desc: 'High-energy group teamwork with sled pushes, battle ropes, and kettlebell circuits.',
      duration: '60 Mins',
      calories: '600+ Kcal',
      badge: 'Teamwork',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 6,
      category: 'mobility',
      title: 'Functional Body Sculpt',
      desc: 'Resistance bands, dumbbells, and pilates ring sculpt targeted for tone and definition.',
      duration: '45 Mins',
      calories: '400+ Kcal',
      badge: 'Sculpt',
      img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const filtered = filter === 'all' ? classesData : classesData.filter((c) => c.category === filter);

  return (
    <section id="classes" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('classes.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.8rem' }}>
            {t('classes.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('classes.desc')}</p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {(['all', 'strength', 'hiit', 'mobility'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                fontFamily: 'var(--font-kicker)',
                fontSize: '0.82rem',
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '0.6rem 1.4rem',
                borderRadius: 'var(--radius-sm)',
                border: filter === cat ? '1px solid var(--primary)' : '1px solid var(--border-subtle)',
                backgroundColor: filter === cat ? 'var(--primary)' : 'var(--bg-main)',
                color: filter === cat ? '#000000' : 'var(--text-primary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat === 'all'
                ? t('classes.filterAll')
                : cat === 'strength'
                ? t('classes.filterStrength')
                : cat === 'hiit'
                ? t('classes.filterHiit')
                : t('classes.filterMobility')}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {filtered.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.25s ease, border-color 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <span
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    zIndex: 2,
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    color: 'var(--primary)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-kicker)',
                    fontWeight: 800,
                  }}
                >
                  {item.badge}
                </span>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 className="font-hero" style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                  {item.desc}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={14} color="var(--primary)" /> {item.duration}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Flame size={14} color="var(--primary)" /> {item.calories}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Users size={14} color="var(--primary)" /> Co-Ed
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
