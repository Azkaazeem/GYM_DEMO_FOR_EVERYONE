import React from 'react';
import { Star } from 'lucide-react';

interface ReviewsProps {
  t: (key: string) => string;
}

export const Reviews: React.FC<ReviewsProps> = ({ t }) => {
  const reviews = [
    {
      id: 1,
      quote:
        'The Muscles Studio changed everything for me. The co-ed atmosphere is genuinely respectful, professional, and motivating. Female trainers here are master class.',
      name: 'Fatima R.',
      role: 'Member for 1 Year • Lost 14kg',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 2,
      quote:
        'Cleanest gym floor and highest grade imported powerlifting racks in town. The custom digital workout board keeps my daily splits locked in.',
      name: 'Tariq Mansoor',
      role: 'Competitive Powerlifter',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 3,
      quote:
        'My husband and I train together every evening. Private lockers, spacious saunas, and elite coaching make this the top co-ed studio.',
      name: 'Amina & Zaid',
      role: 'Pro Couple Members',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    },
  ];

  return (
    <section id="reviews" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('reviews.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.8rem' }}>
            {t('reviews.title')}
          </h2>
        </div>

        {/* Reviews Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {reviews.map((r) => (
            <div
              key={r.id}
              style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.2rem', color: '#f59e0b' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>

              <p style={{ fontSize: '0.92rem', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>
                "{r.quote}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img
                  src={r.img}
                  alt={r.name}
                  style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{r.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700 }}>{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
