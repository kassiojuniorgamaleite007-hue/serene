'use client';

import { useState } from 'react';
import { Users, MessageCircle, Heart, Share2, TrendingUp, Award, Send } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

interface Post {
  id: string;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  category: string;
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: 'Maria Silva',
      avatar: '👩',
      time: '2h atrás',
      content: 'Completei 30 dias de meditação consecutivos! A jornada tem sido transformadora. Minha ansiedade diminuiu significativamente e me sinto mais presente no dia a dia. 🙏✨',
      likes: 42,
      comments: 8,
      category: 'Conquista',
    },
    {
      id: '2',
      author: 'João Santos',
      avatar: '👨',
      time: '5h atrás',
      content: 'Alguém tem dicas para meditar pela manhã? Tenho dificuldade em acordar mais cedo para praticar.',
      likes: 15,
      comments: 12,
      category: 'Dúvida',
    },
    {
      id: '3',
      author: 'Ana Costa',
      avatar: '👩‍🦰',
      time: '1d atrás',
      content: 'A técnica de respiração 4-7-8 mudou minha vida! Consigo dormir muito melhor agora. Recomendo para todos que têm insônia. 😴💙',
      likes: 67,
      comments: 15,
      category: 'Dica',
    },
    {
      id: '4',
      author: 'Pedro Lima',
      avatar: '👨‍🦱',
      time: '2d atrás',
      content: 'Hoje fiz minha primeira meditação de 20 minutos! Parece pouco, mas para mim é uma grande conquista. Obrigado pela comunidade inspiradora! 🌟',
      likes: 89,
      comments: 23,
      category: 'Conquista',
    },
  ]);

  const [newPost, setNewPost] = useState('');
  const [likedPosts, setLikedPosts] = useState<string[]>([]);

  const handleLike = (postId: string) => {
    setLikedPosts(prev => 
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
    
    setPosts(prev => prev.map(post => 
      post.id === postId
        ? { ...post, likes: likedPosts.includes(postId) ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSubmitPost = () => {
    if (newPost.trim()) {
      const post: Post = {
        id: Date.now().toString(),
        author: 'Você',
        avatar: '😊',
        time: 'Agora',
        content: newPost,
        likes: 0,
        comments: 0,
        category: 'Compartilhamento',
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const leaderboard = [
    { name: 'Maria Silva', streak: 45, avatar: '👩', points: 2250 },
    { name: 'Carlos Souza', streak: 38, avatar: '👨‍🦲', points: 1900 },
    { name: 'Ana Costa', streak: 32, avatar: '👩‍🦰', points: 1600 },
    { name: 'Pedro Lima', streak: 28, avatar: '👨‍🦱', points: 1400 },
    { name: 'Juliana Rocha', streak: 25, avatar: '👩‍🦱', points: 1250 },
  ];

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 mb-6 shadow-2xl">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Comunidade Serene
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Conecte-se com pessoas que compartilham sua jornada de mindfulness
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
                Compartilhe sua experiência
              </h3>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="O que você está pensando?"
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={4}
              />
              <div className="flex justify-end mt-4">
                <button
                  onClick={handleSubmitPost}
                  disabled={!newPost.trim()}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Publicar
                </button>
              </div>
            </div>

            {/* Posts */}
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-2xl">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100">
                        {post.author}
                      </h4>
                      <span className="text-sm text-gray-500">{post.time}</span>
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {post.content}
                </p>
                
                <div className="flex items-center gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedPosts.includes(post.id)
                          ? 'fill-red-500 text-red-500'
                          : ''
                      }`}
                    />
                    <span className="font-semibold">{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-semibold">{post.comments}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
                Estatísticas da Comunidade
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">12.5k</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Membros</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">3.2k</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Posts hoje</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">+24%</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Crescimento</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-6 h-6 text-yellow-500" />
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                  Top Meditadores
                </h3>
              </div>
              
              <div className="space-y-3">
                {leaderboard.map((user, index) => (
                  <div
                    key={user.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                      index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                      index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                      'bg-gradient-to-br from-gray-400 to-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    
                    <div className="text-2xl">{user.avatar}</div>
                    
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {user.streak} dias • {user.points} pts
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
