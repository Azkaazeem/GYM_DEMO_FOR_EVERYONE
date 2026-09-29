import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BehindTheStudio } from './components/BehindTheStudio';
import { Classes } from './components/Classes';
import { WorkoutBoard } from './components/WorkoutBoard';
import { Trainers } from './components/Trainers';
import { Pricing } from './components/Pricing';
import { BmiCalculator } from './components/BmiCalculator';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { BackToTop } from './components/BackToTop';
import { AddNoteModal } from './components/AddNoteModal';
import { translations } from './data/translations';
import { ThemeColor, DisplayMode, Language, StickyNote } from './types';

// Default seed notes demonstrating diversity out of the box
const initialNotes: StickyNote[] = [
  {
    id: 'note-1',
    style: 'iron',
    x: 40,
    y: 40,
    title: 'Monday Heavy Push Day',
    tag: 'Strength',
    items: [
      { id: '1', text: 'Barbell Bench Press (4x8 @ 85kg)', done: true },
      { id: '2', text: 'Incline DB Press (3x10 @ 28kg)', done: true },
      { id: '3', text: 'Weighted Dips (3x12)', done: false },
      { id: '4', text: 'Cable Overhead Triceps (4x15)', done: false },
    ],
    createdAt: 'Today, 06:30 AM',
  },
  {
    id: 'note-2',
    style: 'girly',
    x: 340,
    y: 35,
    title: 'Pilates & Glute Sculpt ✨',
    tag: 'Mobility',
    items: [
      { id: '1', text: '20 Min Dynamic Flow Warmup', done: true },
      { id: '2', text: 'Barre Glute Bridges (4x20)', done: true },
      { id: '3', text: 'Electrolyte Pink Smoothie 🍓', done: true },
      { id: '4', text: '3 Liters Pure Water', done: false },
    ],
    createdAt: 'Today, 08:15 AM',
  },
  {
    id: 'note-3',
    style: 'cyber',
    x: 640,
    y: 45,
    title: 'Cardio Inferno Sprints',
    tag: 'Endurance',
    items: [
      { id: '1', text: 'Rowing Machine 2000m Warmup', done: true },
      { id: '2', text: 'Incline Treadmill Sprints (10 Rounds)', done: false },
      { id: '3', text: 'Target Heart Rate > 165 BPM', done: false },
    ],
    createdAt: 'Today, 07:00 AM',
  },
  {
    id: 'note-4',
    style: 'gold',
    x: 50,
    y: 360,
    title: 'Daily High-Protein Diet',
    tag: 'Nutrition',
    items: [
      { id: '1', text: 'Meal 1: Oats + Whey + Berries', done: true },
      { id: '2', text: 'Meal 2: Grilled Chicken Breast & Rice', done: true },
      { id: '3', text: 'Meal 3: Salmon & Steamed Veggies', done: false },
      { id: '4', text: 'Total Intake: 180g Protein target', done: false },
    ],
    createdAt: 'Daily Routine',
  },
  {
    id: 'note-5',
    style: 'classic',
    x: 350,
    y: 365,
    title: 'Co-Ed Partner Workout 👫',
    tag: 'Partner Session',
    items: [
      { id: '1', text: 'Warmup with Coach Sarah', done: true },
      { id: '2', text: 'Battle Ropes Synchronized (5 sets)', done: false },
      { id: '3', text: 'Partner Wall Balls & Med Toss', done: false },
    ],
    createdAt: '5:30 PM Tonight',
  },
  {
    id: 'note-6',
    style: 'glass',
    x: 650,
    y: 375,
    title: 'Mindset & Recovery 🧘',
    tag: 'Wellness',
    items: [
      { id: '1', text: '15 Mins Post-Workout Sauna', done: true },
      { id: '2', text: 'Foam Rolling Hamstrings & Back', done: true },
      { id: '3', text: '8 Hours Deep Sleep Target', done: false },
    ],
    createdAt: 'Night Routine',
  },
];

export const App: React.FC = () => {
  // Navigation Module Tab state (Separating modules cleanly as requested)
  const [activeTab, setActiveTab] = useState<string>('home');

  // Theme state (Gold is default matching Image 1)
  const [theme, setTheme] = useState<ThemeColor>(() => {
    return (localStorage.getItem('studio_theme') as ThemeColor) || 'gold';
  });

  // Mode state
  const [mode, setMode] = useState<DisplayMode>(() => {
    return (localStorage.getItem('studio_mode') as DisplayMode) || 'dark';
  });

  // Language state
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('studio_lang') as Language) || 'en';
  });

  // Notes state
  const [notes, setNotes] = useState<StickyNote[]>(() => {
    try {
      const saved = localStorage.getItem('studio_sticky_notes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return initialNotes;
  });

  // Modal states
  const [addNoteModalOpen, setAddNoteModalOpen] = useState(false);

  // Sync Theme & Mode to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('studio_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    localStorage.setItem('studio_mode', mode);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
    localStorage.setItem('studio_lang', lang);
  }, [lang]);

  // Translation helper
  const t = (key: string): string => {
    const dict = translations[lang] || translations.en;
    return dict[key] || translations.en[key] || key;
  };

  const handleUpdateNotes = (newNotes: StickyNote[]) => {
    setNotes(newNotes);
    localStorage.setItem('studio_sticky_notes', JSON.stringify(newNotes));
  };

  const handleAddNote = (newNote: StickyNote) => {
    const updated = [newNote, ...notes];
    handleUpdateNotes(updated);
  };

  // Scroll to top on tab switch
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      {/* Navbar Matching Image 1 (Clean, uncrowded, no login button, Join The Studio button) */}
      <Navbar
        mode={mode}
        onModeToggle={() => setMode(mode === 'dark' ? 'light' : 'dark')}
        lang={lang}
        onLangChange={setLang}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        t={t}
      />

      {/* Main Module Content: Separate Dedicated Views As Requested */}
      <main style={{ paddingTop: '74px' }}>
        {activeTab === 'home' && (
          <>
            <Hero
              theme={theme}
              onExploreCourses={() => handleTabChange('courses')}
              onStartTraining={() => handleTabChange('contact')}
              t={t}
            />
            {/* Tactical Grid Section: "BEHIND THE STUDIO - PURPOSE OVER HYPE" (Image 3) */}
            <BehindTheStudio t={t} />
            {/* Quick Testimonial Highlights */}
            <Reviews t={t} />
          </>
        )}

        {activeTab === 'courses' && (
          <>
            <Classes t={t} />
            <Pricing t={t} />
          </>
        )}

        {activeTab === 'trainers' && (
          <>
            <Trainers t={t} />
            <BmiCalculator t={t} />
          </>
        )}

        {activeTab === 'board' && (
          <WorkoutBoard
            onOpenAddModal={() => setAddNoteModalOpen(true)}
            notes={notes}
            onUpdateNotes={handleUpdateNotes}
            t={t}
          />
        )}

        {activeTab === 'about' && (
          <>
            <About t={t} />
            <BehindTheStudio t={t} />
          </>
        )}

        {activeTab === 'contact' && (
          <Contact t={t} />
        )}
      </main>

      {/* Persistent Footer with Watermark */}
      <Footer t={t} />

      {/* Left-Side Circular Minimal Back To Top Button (Image 1 & 2) */}
      <BackToTop />

      {/* 3D Robot Mascot AI Chatbot (Image 1 & 2) */}
      <Chatbot lang={lang} t={t} />

      {/* Add Custom Sticky Note Modal */}
      <AddNoteModal
        isOpen={addNoteModalOpen}
        onClose={() => setAddNoteModalOpen(false)}
        onAdd={handleAddNote}
      />
    </div>
  );
};
