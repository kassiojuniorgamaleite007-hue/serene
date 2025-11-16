import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para o banco de dados
export interface UserProgress {
  id: string;
  user_id: string;
  total_sessions: number;
  total_minutes: number;
  current_streak: number;
  longest_streak: number;
  weekly_goal: number;
  weekly_progress: number;
  created_at: string;
  updated_at: string;
}

export interface UserSession {
  id: string;
  user_id: string;
  title: string;
  duration: number;
  category: 'meditation' | 'breathe' | 'sleep' | 'mindfulness';
  description: string;
  completed: boolean;
  completed_at?: string;
  created_at: string;
}

export interface DailyActivity {
  id: string;
  user_id: string;
  date: string;
  completed: boolean;
  sessions: number;
  minutes: number;
  created_at: string;
}
