'use client';

import { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Volume2, VolumeX, Clock, Heart } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

interface Sound {
  id: string;
  title: string;
  category: string;
  duration: string;
  audioUrl: string;
  description: string;
  color: string;
}

export default function SoundsPage() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const sounds: Sound[] = [
    {
      id: '1',
      title: 'Chuva Suave',
      category: 'Natureza',
      duration: '60 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/05/13/audio_257112e87f.mp3',
      description: 'Som relaxante de chuva caindo suavemente',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      id: '2',
      title: 'Ondas do Mar',
      category: 'Natureza',
      duration: '45 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_4e3f3e0d27.mp3',
      description: 'Ondas quebrando na praia',
      color: 'from-cyan-400 to-blue-600',
    },
    {
      id: '3',
      title: 'Floresta Tranquila',
      category: 'Natureza',
      duration: '50 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8e6d5f8.mp3',
      description: 'Pássaros e sons da floresta',
      color: 'from-green-400 to-emerald-600',
    },
    {
      id: '4',
      title: 'Meditação Tibetana',
      category: 'Música',
      duration: '30 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/10/26/audio_24ee25f4f7.mp3',
      description: 'Tigelas tibetanas para meditação profunda',
      color: 'from-purple-400 to-indigo-600',
    },
    {
      id: '5',
      title: 'Piano Relaxante',
      category: 'Música',
      duration: '40 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2023/02/28/audio_c0d1b86e22.mp3',
      description: 'Melodias suaves de piano',
      color: 'from-pink-400 to-rose-600',
    },
    {
      id: '6',
      title: 'Fogo Crepitante',
      category: 'Ambiente',
      duration: '55 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/11/22/audio_4c9e6b2c9f.mp3',
      description: 'Som aconchegante de lareira',
      color: 'from-orange-400 to-red-600',
    },
    {
      id: '7',
      title: 'Vento Suave',
      category: 'Natureza',
      duration: '35 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
      description: 'Brisa suave através das árvores',
      color: 'from-teal-400 to-cyan-600',
    },
    {
      id: '8',
      title: 'Música Zen',
      category: 'Música',
      duration: '45 min',
      audioUrl: 'https://cdn.pixabay.com/audio/2023/01/10/audio_7a6b4f3e89.mp3',
      description: 'Música oriental para relaxamento',
      color: 'from-indigo-400 to-purple-600',
    },
  ];

  const categories = ['Todos', 'Natureza', 'Música', 'Ambiente'];
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredSounds = selectedCategory === 'Todos' 
    ? sounds 
    : sounds.filter(s => s.category === selectedCategory);

  const handlePlay = (soundId: string, audioUrl: string) => {
    if (playing === soundId) {
      audioRef.current?.pause();
      setPlaying(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(audioUrl);
      audio.volume = muted ? 0 : volume;
      audio.loop = true;
      audio.play();
      audioRef.current = audio;
      setPlaying(soundId);
    }
  };

  const toggleMute = () => {
    setMuted(!muted);
    if (audioRef.current) {
      audioRef.current.volume = !muted ? 0 : volume;
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioRef.current && !muted) {
      audioRef.current.volume = newVolume;
    }
  };

  const toggleFavorite = (soundId: string) => {
    setFavorites(prev => 
      prev.includes(soundId) 
        ? prev.filter(id => id !== soundId)
        : [...prev, soundId]
    );
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-600 mb-6 shadow-2xl">
            <Music className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Biblioteca de Sons
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Sons relaxantes e músicas para meditação, sono e concentração
          </p>
        </div>

        {/* Volume Control */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleMute}
              className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-white hover:scale-105 transition-transform"
            >
              {muted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </button>
            
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 min-w-[3rem]">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Sounds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSounds.map((sound) => (
            <div
              key={sound.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition-all"
            >
              <div className={`w-full h-32 rounded-xl bg-gradient-to-br ${sound.color} mb-4 flex items-center justify-center`}>
                <Music className="w-12 h-12 text-white" />
              </div>
              
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                    {sound.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {sound.description}
                  </p>
                </div>
                
                <button
                  onClick={() => toggleFavorite(sound.id)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(sound.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{sound.duration}</span>
                </div>
                
                <button
                  onClick={() => handlePlay(sound.id, sound.audioUrl)}
                  className={`p-3 rounded-xl transition-all ${
                    playing === sound.id
                      ? 'bg-gradient-to-br from-red-500 to-pink-600 text-white'
                      : 'bg-gradient-to-br from-purple-500 to-pink-600 text-white hover:scale-110'
                  }`}
                >
                  {playing === sound.id ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
