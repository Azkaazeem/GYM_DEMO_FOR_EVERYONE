import React, { useState } from 'react';

interface BmiCalculatorProps {
  t: (key: string) => string;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ t }) => {
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('72');
  const [bmi, setBmi] = useState('23.5');
  const [status, setStatus] = useState('Healthy / Optimal Athletic Weight');

  const calculateBmi = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (h > 60 && w > 25) {
      const hM = h / 100;
      const res = (w / (hM * hM)).toFixed(1);
      setBmi(res);

      const val = parseFloat(res);
      if (val < 18.5) setStatus('Underweight • Lean Muscle Bulking Recommended');
      else if (val < 25) setStatus('Optimal Athletic Weight • Maintain & Tone');
      else if (val < 30) setStatus('Overweight • Cardio HIIT & Calorie Deficit');
      else setStatus('Heavy Weight • Structured Coaching Recommended');
    }
  };

  return (
    <section id="bmi" className="section-padding" style={{ backgroundColor: 'var(--bg-main)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('bmi.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.8rem' }}>
            {t('bmi.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('bmi.desc')}</p>
        </div>

        {/* Calculation Box */}
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Height (CM)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    fontWeight: 700,
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Weight (KG)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    fontWeight: 700,
                  }}
                />
              </div>
            </div>

            <button
              onClick={calculateBmi}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem' }}
            >
              {t('bmi.calculate')}
            </button>
          </div>

          {/* Result Card */}
          <div
            style={{
              backgroundColor: 'var(--bg-main)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Calculated BMI Result
            </span>
            <div className="font-hero" style={{ fontSize: '4.5rem', color: 'var(--primary)', lineHeight: 1, margin: '0.8rem 0' }}>
              {bmi}
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {status}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
