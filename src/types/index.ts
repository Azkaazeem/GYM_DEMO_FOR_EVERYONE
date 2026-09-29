export type ThemeColor = 'gold';
export type DisplayMode = 'dark' | 'light';
export type Language = 'en' | 'roman' | 'ur';

export interface UserSession {
  name: string;
  email: string;
  joinedDate: string;
}

export type NoteStyleId =
  | 'iron'
  | 'girly'
  | 'cyber'
  | 'minimal'
  | 'grunge'
  | 'gold'
  | 'classic'
  | 'mint'
  | 'brutalist'
  | 'glass';

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface StickyNote {
  id: string;
  style: NoteStyleId;
  x: number;
  y: number;
  title: string;
  tag: string;
  items: ChecklistItem[];
  createdAt: string;
}
