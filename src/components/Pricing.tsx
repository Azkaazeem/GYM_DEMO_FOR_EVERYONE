import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface PricingProps {
  t: (key: string) => string;
}

export const Pricing: React.FC<PricingProps> = ({ t }) => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      id: 1,
      name: 'Essential Pass',
      price: isYearly ? 24 : 29,
      period: isYearly ? '/mo billed yearly' : '/month',
      desc: 'Ideal for self-guided training on the main gym floor.',
      features: [
        'Complete co-ed floor access',
        'Private locker & rainfall shower',
        'Interactive Sticky Workout Board',
        'Complimentary high-speed Wi-Fi',
      ],
      featured: false,
    },
    {
      id: 2,
      name: 'Pro Studio Unlimited',
      price: isYearly ? 48 : 59,
      period: isYearly ? '/mo billed yearly' : '/month',
      desc: 'Full studio access with daily classes & infrared sauna.',
      features: [
        'Unlimited gym floor & machines',
        'All 60+ weekly group fitness classes',
        'Infrared sauna & steam recovery',
        'Workout Sticky Board Unlimited',
        'Free monthly InBody body composition scan',
        '1 Free guest day pass per month',
      ],
      featured: true,
    },
    {
      id: 3,
      name: 'VIP Elite Performance',
      price: isYearly ? 79 : 99,
      period: isYearly ? '/mo billed yearly' : '/month',
      desc: 'Total transformation package with 1-on-1 coaching & macros.',
      features: [
        '24/7 VIP keycard private entrance',
        '2 Private 1-on-1 personal coaching sessions/mo',
        'Tailored clinical nutrition macro blueprint',
        'Dedicated luxury personal locker',
        'Daily complimentary pre-workout & shake bar',
        'Priority studio class booking',
      ],
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('pricing.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.8rem' }}>
            {t('pricing.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('pricing.desc')}</p>
        </div>

        {/* Toggle Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 800, color: !isYearly ? 'var(--primary)' : 'var(--text-muted)' }}>
            {t('pricing.monthly')}
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            style={{
              width: '52px',
              height: '28px',
              borderRadius: '999px',
              backgroundColor: isYearly ? 'var(--primary)' : 'var(--bg-main)',
              border: '1px solid var(--border-subtle)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease',
            }}
          >
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: isYearly ? '#000' : 'var(--text-primary)',
                position: 'absolute',
                top: '3px',
                left: isYearly ? '27px' : '4px',
                transition: 'left 0.2s ease',
              }}
            />
          </button>
          <span style={{ fontSize: '0.88rem', fontWeight: 800, color: isYearly ? 'var(--primary)' : 'var(--text-muted)' }}>
            {t('pricing.yearly')}
          </span>
        </div>

        {/* Pricing Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'stretch' }}>
          {plans.map((p) => (
            <div
              key={p.id}
              style={{
                backgroundColor: 'var(--bg-main)',
                border: p.featured ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: p.featured ? '0 20px 40px var(--primary-glow)' : 'none',
              }}
            >
              {p.featured && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--primary)',
                    color: '#000',
                    fontFamily: 'var(--font-kicker)',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    padding: '0.2rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              <h3 className="font-hero" style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>
                {p.name}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{p.desc}</p>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '1.8rem' }}>
                <span className="font-hero" style={{ fontSize: '3.6rem', color: 'var(--primary)', lineHeight: 1 }}>
                  ${p.price}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{p.period}</span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem', flexGrow: 1 }}>
                {p.features.map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem' }}>
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(var(--primary-rgb), 0.15)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', marginTop: 'auto' }}
              >
                {t('pricing.selectPlan')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
