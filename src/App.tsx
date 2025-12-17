import React, { useState, useEffect } from 'react';
import { DjangoLevels } from './components/DjangoLevels';
import { Header } from './components/Header';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <DjangoLevels />
        </main>
      </div>
    </ThemeProvider>
  );
}
