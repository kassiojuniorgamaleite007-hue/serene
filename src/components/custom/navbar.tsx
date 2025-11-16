'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Brain, Wind, Moon, Sparkles, Music, Users, Settings } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', icon: Home, label: 'Início' },
    { href: '/meditate', icon: Brain, label: 'Meditar' },
    { href: '/breathe', icon: Wind, label: 'Respirar' },
    { href: '/sounds', icon: Music, label: 'Sons' },
    { href: '/community', icon: Users, label: 'Comunidade' },
    { href: '/settings', icon: Settings, label: 'Config' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around md:justify-center md:gap-8 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                    : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs md:text-sm font-semibold">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
