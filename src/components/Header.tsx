import React from 'react';
import { Code2, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 text-white shadow-lg transition-colors duration-300">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Code2 className="w-10 h-10" />
            <div>
              <h1 className="text-3xl">Django Complete Reference</h1>
              <p className="text-green-100 dark:text-green-200 mt-1">From Basics to Production - Interactive Learning Guide</p>
            </div>
          </div>
          
          <button
            onClick={toggleTheme}
            className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-6 h-6" />
            ) : (
              <Sun className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}