import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { NoteStyleId, StickyNote } from '../types';

interface AddNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (note: StickyNote) => void;
}

export const AddNoteModal: React.FC<AddNoteModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [selectedStyle, setSelectedStyle] = useState<NoteStyleId>('iron');
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Strength');
  const [items, setItems] = useState<string[]>([
    '4x8 Barbell Squat (Heavy)',
    '3x10 Roman Deadlifts',
    '3 Liters Water & Hydration',
  ]);

  if (!isOpen) return null;

  const styleOptions: { id: NoteStyleId; label: string; bg: string; color: string }[] = [
    { id: 'iron', label: 'Gym Iron', bg: '#181b20', color: '#eab308' },
    { id: 'girly', label: 'Girly Chic', bg: '#ffd6e0', color: '#c9184a' },
    { id: 'cyber', label: 'Cyber Neon', bg: '#0a192f', color: '#00f0ff' },
    { id: 'minimal', label: 'Clean Paper', bg: '#ffffff', color: '#1e293b' },
    { id: 'grunge', label: 'Maximalist', bg: '#ff3366', color: '#ffffff' },
    { id: 'gold', label: 'Gold Beast', bg: '#1c1917', color: '#fef08a' },
    { id: 'classic', label: 'Post-It', bg: '#fef08a', color: '#713f12' },
    { id: 'mint', label: 'Mint Fresh', bg: '#bbf7d0', color: '#166534' },
    { id: 'brutalist', label: 'Brutalist', bg: '#ffffff', color: '#000000' },
    { id: 'glass', label: 'Frost Glass', bg: 'rgba(255,255,255,0.2)', color: '#ffffff' },
  ];

  const handleAddItem = () => {
    setItems([...items, '']);
  };

  const handleItemChange = (index: number, val: string) => {
    const next = [...items];
    next[index] = val;
    setItems(next);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const checklist = items
      .filter((i) => i.trim().length > 0)
      .map((text, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        text: text.trim(),
        done: false,
      }));

    const newNote: StickyNote = {
      id: `note-${Date.now()}`,
      style: selectedStyle,
      x: 60 + Math.floor(Math.random() * 200),
      y: 60 + Math.floor(Math.random() * 150),
      title: title.trim(),
      tag: tag.trim() || 'Goal',
      items: checklist.length > 0 ? checklist : [{ id: '1', text: 'Workout Session', done: false }],
      createdAt: 'Just now',
    };

    onAdd(newNote);
    onClose();
    setTitle('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(10px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <h3 className="font-hero" style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>
          PIN NEW WORKOUT GOAL
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.4rem' }}>
          Choose your visual style aesthetic from the 10 note options:
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {/* Style Picker (10 styles) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              1. Note Style Aesthetic (10 Options)
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.45rem' }}>
              {styleOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelectedStyle(opt.id)}
                  style={{
                    backgroundColor: opt.bg,
                    color: opt.color,
                    border: selectedStyle === opt.id ? '2px solid #ffffff' : '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.45rem 0.2rem',
                    textAlign: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: selectedStyle === opt.id ? '0 0 10px rgba(255,255,255,0.4)' : 'none',
                    transform: selectedStyle === opt.id ? 'scale(1.05)' : 'scale(1)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              2. Title / Muscle Target
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Push Day: Heavy Bench & Delts"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              3. Category Tag
            </label>
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Strength, Mobility, Diet, or Cardio"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>
                4. Routine Checklist Items
              </label>
              <button
                type="button"
                onClick={handleAddItem}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--primary)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem',
                }}
              >
                <Plus size={14} /> Add Line
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {items.map((it, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.4rem' }}>
                  <input
                    type="text"
                    value={it}
                    onChange={(e) => handleItemChange(idx, e.target.value)}
                    placeholder="e.g. 4x10 Incline Dumbbell Press"
                    style={{
                      flexGrow: 1,
                      padding: '0.6rem 0.8rem',
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      fontSize: '0.85rem',
                    }}
                  />
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      style={{
                        padding: '0 0.6rem',
                        backgroundColor: 'transparent',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.6rem', padding: '0.9rem' }}
          >
            Pin Note To Board 📌
          </button>
        </form>
      </div>
    </div>
  );
};
