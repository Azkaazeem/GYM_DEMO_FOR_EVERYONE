import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-to-top-circle"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to Top"
      aria-label="Back to Top"
    >
      <ArrowUp size={18} strokeWidth={2.5} />
    </button>
  );
};
