'use client';

import { TrendingUp, Flame, Target, Clock, Brain, Wind, Moon, Sparkles, Play, LogOut } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import CalendarStreak from '@/components/custom/calendar-streak';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase, UserProgress as DBUserProgress, UserSession as DBUserSession, DailyActivity as DBDailyActivity } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<DBUserProgress | null>(null);
  const [sessions, setSessions] = useState<DBUserSession[]>([]);
  const [activities, setActivities] = useState<DBDailyActivity[]>([]);

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push('/auth');
      return;
    }

    setUser(session.user);
    await loadUserData(session.user.id);
    setLoading(false);
  }

  async function loadUserData(userId: string) {
    // Carregar progresso do usuário
    let { data: userProgress } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .single();

    // Se não existir, criar progresso inicial
    if (!userProgress) {
      const { data: newProgress } = await supabase
        .from('user_progress')
        .insert({
          user_id: userId,
          total_sessions: 0,
          total_minutes: 0,
          current_streak: 0,
          longest_streak: 0,
          weekly_goal: 7,
          weekly_progress: 0,
        })
        .select()
        .single();
      
      userProgress = newProgress;
    }

    setProgress(userProgress);

    // Carregar sessões do usuário
    const { data: userSessions } = await supabase
      .from('user_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(4);

    // Se não houver sessões, criar sessões de exemplo
    if (!userSessions || userSessions.length === 0) {
      const exampleSessions = [
        {
          user_id: userId,
          title: 'Meditação Guiada',
          duration: 10,
          category: 'meditation',
          description: 'Encontre paz interior com esta meditação guiada',
          completed: false,
        },
        {
          user_id: userId,
          title: 'Respiração 4-7-8',
          duration: 5,
          category: 'breathe',
          description: 'Técnica de respiração para relaxamento profundo',
          completed: false,
        },
        {
          user_id: userId,
          title: 'Sons da Natureza',
          duration: 30,
          category: 'sleep',
          description: 'Adormeça com sons relaxantes da natureza',
          completed: false,
        },
        {
          user_id: userId,
          title: 'Mindfulness Diário',
          duration: 15,
          category: 'mindfulness',
          description: 'Pratique atenção plena no momento presente',
          completed: false,
        },
      ];

      await supabase.from('user_sessions').insert(exampleSessions);
      
      const { data: newSessions } = await supabase
        .from('user_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(4);
      
      setSessions(newSessions || []);
    } else {
      setSessions(userSessions);
    }

    // Carregar atividades dos últimos 30 dias
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: dailyActivities } = await supabase
      .from('daily_activities')
      .select('*')
      .eq('user_id', userId)
      .gte('date', thirtyDaysAgo.toISOString().split('T')[0])
      .order('date', { ascending: false });

    setActivities(dailyActivities || []);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/auth');
  }

  // Função para tocar som ao clicar nos ícones
  const playSound = (frequency: number = 440, duration: number = 200) => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (error) {
      console.log('Áudio não disponível');
    }
  };

  // Função para iniciar sessão
  const handleStartSession = (session: DBUserSession) => {
    playSound(523.25, 300); // Nota C5
    
    // Redirecionar para a página apropriada baseada na categoria
    const categoryRoutes: { [key: string]: string } = {
      meditation: '/meditate',
      breathe: '/breathe',
      sleep: '/sleep',
      mindfulness: '/mindfulness',
    };
    
    const route = categoryRoutes[session.category] || '/meditate';
    router.push(route);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Bem-vindo ao Serene
            </h1>
            <button
              onClick={() => {
                playSound(329.63, 200); // Nota E4
                handleLogout();
              }}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              title="Sair"
            >
              <LogOut className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Olá, {user?.email?.split('@')[0]}! Seu refúgio diário para meditação, mindfulness e sono tranquilo
          </p>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div 
            onClick={() => playSound(261.63, 150)}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">{progress?.current_streak || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">dias seguidos</p>
              </div>
            </div>
          </div>
          
          <div 
            onClick={() => playSound(293.66, 150)}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">{progress?.total_sessions || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">sessões totais</p>
              </div>
            </div>
          </div>
          
          <div 
            onClick={() => playSound(329.63, 150)}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">{progress?.total_minutes || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">minutos</p>
              </div>
            </div>
          </div>
          
          <div 
            onClick={() => playSound(349.23, 150)}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {progress?.weekly_progress || 0}/{progress?.weekly_goal || 7}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">meta semanal</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Calendar Streak */}
        <div className="mb-8">
          <CalendarStreak activities={activities.map(a => ({
            date: a.date,
            completed: a.completed,
            sessions: a.sessions,
            minutes: a.minutes,
          }))} />
        </div>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link 
            href="/meditate" 
            className="group"
            onClick={() => playSound(392.00, 200)}
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              <Brain className="w-12 h-12 text-white mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Meditar</h3>
              <p className="text-blue-100">Encontre paz interior</p>
            </div>
          </Link>
          
          <Link 
            href="/breathe" 
            className="group"
            onClick={() => playSound(440.00, 200)}
          >
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              <Wind className="w-12 h-12 text-white mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Respirar</h3>
              <p className="text-cyan-100">Acalme sua mente</p>
            </div>
          </Link>
          
          <Link 
            href="/sleep" 
            className="group"
            onClick={() => playSound(493.88, 200)}
          >
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              <Moon className="w-12 h-12 text-white mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Dormir</h3>
              <p className="text-indigo-100">Sons relaxantes</p>
            </div>
          </Link>
          
          <Link 
            href="/mindfulness" 
            className="group"
            onClick={() => playSound(523.25, 200)}
          >
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              <Sparkles className="w-12 h-12 text-white mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Mindfulness</h3>
              <p className="text-purple-100">Viva o presente</p>
            </div>
          </Link>
        </div>
        
        {/* Recommended Sessions */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
            Recomendado para Você
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 hover:shadow-lg transition-all border border-gray-200 dark:border-gray-600"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                      {session.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {session.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {session.duration} min
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleStartSession(session)}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
                  >
                    <Play className="w-5 h-5 text-white ml-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
