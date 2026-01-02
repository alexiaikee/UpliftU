
export type MoodType = 'happy' | 'calm' | 'anxious' | 'tired' | 'sad' | 'angry';

export interface MoodEntry {
  id: string;
  date: string; // ISO string (YYYY-MM-DD)
  type: MoodType;
  timestamp: number;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string (YYYY-MM-DD)
  title: string;
  content: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  university?: string;
  joinDate: string; // ISO string (YYYY-MM-DD)
}

export type Screen = 'splash' | 'auth' | 'onboarding' | 'dashboard' | 'mood' | 'journal' | 'journal_editor' | 'calendar' | 'tips' | 'progress' | 'profile' | 'notifications' | 'bin' | 'intro';
