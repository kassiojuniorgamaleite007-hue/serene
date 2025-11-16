'use client';

import { useState, useEffect } from 'react';
import { Settings, Bell, Palette, Moon, Sun, Volume2, Clock, User, Mail, Lock, Save } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

interface NotificationSettings {
  dailyReminder: boolean;
  reminderTime: string;
  weeklyReport: boolean;
  communityUpdates: boolean;
  soundEnabled: boolean;
}

interface ThemeSettings {
  mode: 'light' | 'dark' | 'auto';
  primaryColor: string;
  accentColor: string;
}

export default function SettingsPage() {
  const [notifications, setNotifications] = useState<NotificationSettings>({
    dailyReminder: true,
    reminderTime: '09:00',
    weeklyReport: true,
    communityUpdates: false,
    soundEnabled: true,
  });

  const [theme, setTheme] = useState<ThemeSettings>({
    mode: 'auto',
    primaryColor: 'purple',
    accentColor: 'pink',
  });

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  });

  const colors = [
    { name: 'Roxo', value: 'purple', gradient: 'from-purple-500 to-purple-600' },
    { name: 'Azul', value: 'blue', gradient: 'from-blue-500 to-blue-600' },
    { name: 'Verde', value: 'green', gradient: 'from-green-500 to-green-600' },
    { name: 'Rosa', value: 'pink', gradient: 'from-pink-500 to-pink-600' },
    { name: 'Laranja', value: 'orange', gradient: 'from-orange-500 to-orange-600' },
    { name: 'Vermelho', value: 'red', gradient: 'from-red-500 to-red-600' },
    { name: 'Ciano', value: 'cyan', gradient: 'from-cyan-500 to-cyan-600' },
    { name: 'Índigo', value: 'indigo', gradient: 'from-indigo-500 to-indigo-600' },
  ];

  const handleSaveNotifications = () => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    alert('Configurações de notificação salvas!');
  };

  const handleSaveTheme = () => {
    localStorage.setItem('theme', JSON.stringify(theme));
    applyTheme();
    alert('Tema salvo com sucesso!');
  };

  const applyTheme = () => {
    const root = document.documentElement;
    
    if (theme.mode === 'dark' || (theme.mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const handleSaveProfile = () => {
    alert('Perfil atualizado com sucesso!');
  };

  useEffect(() => {
    const savedNotifications = localStorage.getItem('notifications');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
    
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme));
    }
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-gray-500 to-gray-700 mb-6 shadow-2xl">
            <Settings className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-300 dark:to-gray-100 bg-clip-text text-transparent">
            Configurações
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Personalize sua experiência no Serene
          </p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                Perfil
              </h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="seu@email.com"
                />
              </div>
              
              <button
                onClick={handleSaveProfile}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Salvar Perfil
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                Notificações
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    Lembrete Diário
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receba lembretes para meditar
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.dailyReminder}
                    onChange={(e) => setNotifications({ ...notifications, dailyReminder: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              {notifications.dailyReminder && (
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Horário do Lembrete
                  </label>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-500" />
                    <input
                      type="time"
                      value={notifications.reminderTime}
                      onChange={(e) => setNotifications({ ...notifications, reminderTime: e.target.value })}
                      className="flex-1 p-2 rounded-lg bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    Relatório Semanal
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Resumo do seu progresso
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyReport}
                    onChange={(e) => setNotifications({ ...notifications, weeklyReport: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    Atualizações da Comunidade
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Novidades e posts populares
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.communityUpdates}
                    onChange={(e) => setNotifications({ ...notifications, communityUpdates: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    Sons de Notificação
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tocar som ao receber notificações
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.soundEnabled}
                    onChange={(e) => setNotifications({ ...notifications, soundEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <button
                onClick={handleSaveNotifications}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Salvar Notificações
              </button>
            </div>
          </div>

          {/* Theme Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                Personalização
              </h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Modo de Tema
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setTheme({ ...theme, mode: 'light' })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme.mode === 'light'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                        : 'border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Claro</p>
                  </button>
                  
                  <button
                    onClick={() => setTheme({ ...theme, mode: 'dark' })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme.mode === 'dark'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                        : 'border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2 text-indigo-500" />
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Escuro</p>
                  </button>
                  
                  <button
                    onClick={() => setTheme({ ...theme, mode: 'auto' })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme.mode === 'auto'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                        : 'border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <Settings className="w-6 h-6 mx-auto mb-2 text-gray-500" />
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Auto</p>
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Cor Principal
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setTheme({ ...theme, primaryColor: color.value })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        theme.primaryColor === color.value
                          ? 'border-gray-800 dark:border-white scale-110'
                          : 'border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${color.gradient} mb-2`}></div>
                      <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">{color.name}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              <button
                onClick={handleSaveTheme}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Salvar Tema
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
