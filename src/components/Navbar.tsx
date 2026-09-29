import React, { useState } from 'react';
import { Moon, Sun, Globe, Dumbbell, ChevronRight, Menu, X } from 'lucide-react';
import { DisplayMode, Language } from '../types';

interface NavbarProps {
  mode: DisplayMode;
  onModeToggle: () => void;
  lang: Language;
  onLangChange: (lang: Language) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  t: (key: string) => string;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  onModeToggle,
  lang,
  onLangChange,
  activeTab,
  onTabChange,
  t,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'courses', label: t('nav.classes') },
    { id: 'trainers', label: t('nav.trainers') },
    { id: 'board', label: t('nav.board') },
    { id: 'about', label: t('nav.about') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleMobileNavClick = (id: string) => {
    onTabChange(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '72px',
        backgroundColor: 'var(--nav-bg)',
        borderBottom: '1px solid var(--border-subtle)',
        zIndex: 1000,
        transition: 'all 0.25s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%',
        }}
      >
        {/* Brand Logo matching user reference: THE MUSCLES / STUDIO */}
        <div
          onClick={() => handleMobileNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            cursor: 'pointer',
            userSelect: 'none',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              backgroundColor: '#000000',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)',
            }}
          >
            <Dumbbell size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span
              style={{
                fontFamily: 'var(--font-hero)',
                fontSize: '1.25rem',
                fontWeight: 900,
                letterSpacing: '0.04em',
                color: 'var(--text-primary)',
              }}
            >
              {t('nav.brandMain')}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-kicker)',
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: 'var(--primary)',
              }}
            >
              {t('nav.brandSub')}
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation Links (Image 1 Exact Layout) */}
        <nav className="desktop-nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`nav-tab-btn ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
              {activeTab === item.id && <span className="nav-tab-underline" />}
            </button>
          ))}
        </nav>

        {/* Right Section Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
          {/* Language Switcher */}
          <div className="desktop-control" style={{ position: 'relative' }}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="control-icon-btn"
              style={{ width: 'auto', padding: '0 0.65rem', gap: '0.35rem' }}
              title="Language"
            >
              <Globe size={14} />
              <span style={{ fontSize: '0.78rem' }}>{lang === 'en' ? 'EN' : lang === 'roman' ? 'ROM' : 'اردو'}</span>
            </button>

            {langDropdownOpen && (
              <div className="dropdown-popover">
                <button
                  onClick={() => {
                    onLangChange('en');
                    setLangDropdownOpen(false);
                  }}
                  className={`dropdown-popover-item ${lang === 'en' ? 'selected' : ''}`}
                >
                  🇺🇸 English
                </button>
                <button
                  onClick={() => {
                    onLangChange('roman');
                    setLangDropdownOpen(false);
                  }}
                  className={`dropdown-popover-item ${lang === 'roman' ? 'selected' : ''}`}
                >
                  🇵🇰 Roman Urdu
                </button>
                <button
                  onClick={() => {
                    onLangChange('ur');
                    setLangDropdownOpen(false);
                  }}
                  className={`dropdown-popover-item ${lang === 'ur' ? 'selected' : ''}`}
                >
                  🇵🇰 اردو (Urdu)
                </button>
              </div>
            )}
          </div>

          {/* Dark / Light Mode Button (Matches Image 1) */}
          <button
            onClick={onModeToggle}
            className="control-icon-btn"
            title="Toggle Light / Dark Mode"
          >
            {mode === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* JOIN THE STUDIO > Button (Image 1 Exact Match) */}
          <button
            onClick={() => onTabChange('contact')}
            className="btn btn-primary join-studio-desktop-btn"
          >
            <span>JOIN THE STUDIO</span>
            <ChevronRight size={16} strokeWidth={3} />
          </button>

          {/* Hamburger Menu Toggle Button (Visible on < 1024px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hamburger-toggle-btn"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer (< 1024px) */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay">
          <div className="mobile-drawer-container">
            {/* Nav Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMobileNavClick(item.id)}
                  style={{
                    background: activeTab === item.id ? 'rgba(var(--primary-rgb), 0.15)' : 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    fontFamily: 'var(--font-kicker)',
                    fontSize: '1.25rem',
                    fontWeight: 900,
                    color: activeTab === item.id ? 'var(--primary)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{item.label}</span>
                  {activeTab === item.id && <ChevronRight size={18} color="var(--primary)" />}
                </button>
              ))}
            </div>

            {/* Language Selection Row in Mobile Drawer */}
            <div
              style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '1.2rem',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                Language:
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[
                  { id: 'en', label: 'English' },
                  { id: 'roman', label: 'Roman Urdu' },
                  { id: 'ur', label: 'اردو' },
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => onLangChange(l.id as Language)}
                    style={{
                      padding: '0.45rem 0.8rem',
                      backgroundColor: lang === l.id ? 'var(--primary)' : 'var(--bg-surface)',
                      color: lang === l.id ? '#000' : 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Full-width Join The Studio Button in Mobile Drawer */}
            <button
              onClick={() => handleMobileNavClick('contact')}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.95rem', fontSize: '0.95rem' }}
            >
              <span>JOIN THE STUDIO</span>
              <ChevronRight size={18} strokeWidth={3} />
            </button>
          </div>
        </div>
      )}

      {/* Scoped Responsive CSS */}
      <style>{`
        .desktop-nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-tab-btn {
          background: transparent;
          border: none;
          font-family: var(--font-kicker);
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.4rem 0;
          transition: color 0.2s ease;
          position: relative;
        }
        .nav-tab-btn:hover, .nav-tab-btn.active {
          color: var(--primary);
        }
        .nav-tab-underline {
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--primary);
        }
        .control-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-weight: 700;
          transition: border-color 0.2s ease;
        }
        .control-icon-btn:hover {
          border-color: var(--primary);
        }
        .dropdown-popover {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          box-shadow: 0 12px 30px rgba(0,0,0,0.5);
          padding: 0.4rem;
          min-width: 145px;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          z-index: 1050;
        }
        .dropdown-popover-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.5rem 0.75rem;
          background: transparent;
          color: var(--text-primary);
          border: none;
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          text-align: left;
          width: 100%;
        }
        .dropdown-popover-item:hover, .dropdown-popover-item.selected {
          background-color: rgba(var(--primary-rgb), 0.15);
          color: var(--primary);
        }
        .join-studio-desktop-btn {
          padding: 0.65rem 1.3rem;
          font-size: 0.82rem;
          font-weight: 900;
          letter-spacing: 0.06em;
        }
        .hamburger-toggle-btn {
          display: none;
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .mobile-drawer-overlay {
          position: fixed;
          top: 72px;
          left: 0;
          width: 100%;
          height: calc(100vh - 72px);
          background-color: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 999;
          overflow-y: auto;
          padding: 1.5rem;
        }
        .mobile-drawer-container {
          max-width: 480px;
          margin: 0 auto;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .desktop-nav-links {
            display: none !important;
          }
          .hamburger-toggle-btn {
            display: flex !important;
          }
        }
        @media (max-width: 640px) {
          .desktop-control {
            display: none !important;
          }
          .join-studio-desktop-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};
