import React, { useState, useEffect, useRef } from 'react';
import { Plus, RefreshCw, Trash2, CheckSquare, Square } from 'lucide-react';
import { StickyNote } from '../types';

interface WorkoutBoardProps {
  onOpenAddModal: () => void;
  notes: StickyNote[];
  onUpdateNotes: (notes: StickyNote[]) => void;
  t: (key: string) => string;
}

export const WorkoutBoard: React.FC<WorkoutBoardProps> = ({
  onOpenAddModal,
  notes,
  onUpdateNotes,
  t,
}) => {
  const [boardSurface, setBoardSurface] = useState<'cork' | 'whiteboard' | 'glass'>(() => {
    return (localStorage.getItem('board_surface') as any) || 'glass';
  });

  const canvasRef = useRef<HTMLDivElement>(null);

  const toggleSurface = () => {
    const next = boardSurface === 'glass' ? 'cork' : boardSurface === 'cork' ? 'whiteboard' : 'glass';
    setBoardSurface(next);
    localStorage.setItem('board_surface', next);
  };

  const handleToggleTask = (noteId: string, itemId: string) => {
    const updated = notes.map((n) => {
      if (n.id === noteId) {
        return {
          ...n,
          items: n.items.map((i) => (i.id === itemId ? { ...i, done: !i.done } : i)),
        };
      }
      return n;
    });
    onUpdateNotes(updated);
  };

  const handleDeleteNote = (noteId: string) => {
    const updated = notes.filter((n) => n.id !== noteId);
    onUpdateNotes(updated);
  };

  // Drag and Drop Handling
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; initialX: number; initialY: number }>({
    x: 0,
    y: 0,
    initialX: 0,
    initialY: 0,
  });

  const startDrag = (e: React.MouseEvent | React.TouchEvent, note: StickyNote) => {
    const target = e.target as HTMLElement;
    if (['BUTTON', 'INPUT', 'SVG', 'PATH'].includes(target.tagName) || target.closest('button')) {
      return;
    }

    setActiveDragId(note.id);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    dragStartRef.current = {
      x: clientX,
      y: clientY,
      initialX: note.x,
      initialY: note.y,
    };
  };

  useEffect(() => {
    if (!activeDragId) return;

    const onMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const dx = clientX - dragStartRef.current.x;
      const dy = clientY - dragStartRef.current.y;

      const newX = Math.max(10, Math.min(880, dragStartRef.current.initialX + dx));
      const newY = Math.max(10, Math.min(680, dragStartRef.current.initialY + dy));

      const updated = notes.map((n) =>
        n.id === activeDragId ? { ...n, x: newX, y: newY } : n
      );
      onUpdateNotes(updated);
    };

    const onEnd = () => {
      setActiveDragId(null);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onEnd);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [activeDragId, notes, onUpdateNotes]);

  return (
    <section id="board" className="section-padding tactical-grid-bg" style={{ minHeight: '85vh' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
            <span className="font-kicker" style={{ color: 'var(--text-kicker)' }}>
              {t('board.kicker')}
            </span>
            <span style={{ width: '30px', height: '3px', backgroundColor: 'var(--primary)' }} />
          </div>
          <h2 className="font-hero" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginBottom: '0.8rem' }}>
            {t('board.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('board.desc')}</p>
        </div>

        {/* Board Frame Container */}
        <div
          style={{
            borderRadius: 'var(--radius-lg)',
            border:
              boardSurface === 'cork'
                ? '12px solid #5a3e2b'
                : boardSurface === 'whiteboard'
                ? '12px solid #334155'
                : '1px solid var(--border-active)',
            backgroundColor:
              boardSurface === 'glass' ? 'rgba(15, 18, 24, 0.7)' : 'transparent',
            backdropFilter: boardSurface === 'glass' ? 'blur(20px)' : 'none',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.6)',
            overflow: 'hidden',
          }}
        >
          {/* Top Control Bar: Canvas & Add Routine Buttons Only */}
          <div
            style={{
              padding: '0.8rem 1.4rem',
              backgroundColor: 'var(--bg-surface)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '0.65rem',
            }}
          >
            <button
              onClick={toggleSurface}
              className="btn btn-outline"
              style={{
                padding: '0.45rem 0.95rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
              title="Toggle Canvas Mode"
            >
              <RefreshCw size={14} />
              <span>Canvas</span>
            </button>

            <button
              onClick={onOpenAddModal}
              className="btn btn-primary"
              style={{
                width: '36px',
                height: '36px',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-sm)',
              }}
              title="Add Routine"
            >
              <Plus size={18} strokeWidth={2.5} />
            </button>
          </div>

          {/* Interactive Canvas Canvas */}
          <div
            ref={canvasRef}
            style={{
              position: 'relative',
              width: '100%',
              minHeight: '680px',
              height: '720px',
              backgroundColor:
                boardSurface === 'cork'
                  ? '#261b13'
                  : boardSurface === 'whiteboard'
                  ? '#f8fafc'
                  : 'transparent',
              backgroundImage:
                boardSurface === 'cork'
                  ? 'radial-gradient(#3a2b20 15%, transparent 16%), radial-gradient(#1c130d 15%, transparent 16%)'
                  : boardSurface === 'whiteboard'
                  ? 'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)'
                  : 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              overflow: 'hidden',
            }}
          >
            {notes.map((note) => {
              const completedCount = note.items.filter((i) => i.done).length;
              const isWashi = note.style === 'mint' || note.style === 'classic';

              return (
                <div
                  key={note.id}
                  className={`sticky-note note-style-${note.style}`}
                  style={{
                    left: `${note.x}px`,
                    top: `${note.y}px`,
                  }}
                  onMouseDown={(e) => startDrag(e, note)}
                  onTouchStart={(e) => startDrag(e, note)}
                >
                  {isWashi ? <div className="note-washi-tape" /> : <div className="note-pushpin" />}

                  {/* Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.6rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        padding: '0.15rem 0.45rem',
                        borderRadius: '3px',
                        backgroundColor: 'rgba(0,0,0,0.25)',
                      }}
                    >
                      {note.tag}
                    </span>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'inherit',
                        opacity: 0.6,
                      }}
                      title="Remove Note"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  {/* Title */}
                  <div
                    style={{
                      fontFamily: 'var(--font-kicker)',
                      fontWeight: 800,
                      fontSize: '1.05rem',
                      lineHeight: 1.25,
                      marginBottom: '0.7rem',
                    }}
                  >
                    {note.title}
                  </div>

                  {/* Checklist */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flexGrow: 1 }}>
                    {note.items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleToggleTask(note.id, item.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          textDecoration: item.done ? 'line-through' : 'none',
                          opacity: item.done ? 0.6 : 1,
                        }}
                      >
                        {item.done ? (
                          <CheckSquare size={14} style={{ marginTop: '2px', color: 'var(--primary)' }} />
                        ) : (
                          <Square size={14} style={{ marginTop: '2px' }} />
                        )}
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div
                    style={{
                      marginTop: '0.8rem',
                      paddingTop: '0.4rem',
                      borderTop: '1px dashed rgba(0,0,0,0.15)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      opacity: 0.8,
                    }}
                  >
                    <span>{completedCount}/{note.items.length} Done</span>
                    <span>{note.createdAt}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
