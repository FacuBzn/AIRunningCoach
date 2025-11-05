'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
    { name: 'Asistente IA', href: '/assistant', icon: '🤖' },
    { name: 'Perfil', href: '/profile', icon: '👤' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-dark-lighter border-r border-dark-light hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <span className="text-4xl">🏃‍♂️</span>
            <div>
              <h1 className="text-xl font-display font-bold text-primary group-hover:text-primary-light transition">
                AI Running
              </h1>
              <p className="text-xs text-text-muted">Coach</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  isActive(item.href)
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'text-text-secondary hover:bg-dark-light hover:text-text-primary'
                }
              `}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-dark-light">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
            <p className="text-xs text-text-muted mb-1">Fase Actual</p>
            <p className="text-sm font-display font-bold text-primary">MVP - Auth ✅</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Navigation */}
        <div className="md:hidden bg-dark-lighter border-b border-dark-light p-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="text-2xl">🏃‍♂️</span>
              <span className="font-display font-bold text-primary">AI Running Coach</span>
            </Link>
          </div>
          <div className="flex gap-2 mt-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex-1 flex flex-col items-center gap-1 py-2 rounded-lg transition
                  ${
                    isActive(item.href)
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-dark-light'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

