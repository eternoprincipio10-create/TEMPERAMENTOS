import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { BookOpen, Users, HelpCircle, LayoutDashboard, Compass, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  activeTab: 'home' | 'about' | 'assessment' | 'admin' | 'ministries';
  setActiveTab: (tab: 'home' | 'about' | 'assessment' | 'admin' | 'ministries') => void;
  hasCompletedAssessment: boolean;
}

export default function Header({
  currentLang,
  onLangChange,
  activeTab,
  setActiveTab,
  hasCompletedAssessment
}: HeaderProps) {
  const t = TRANSLATIONS[currentLang];

  return (
    <header className="sticky top-0 z-50 bg-[#050B18]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" id="header-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center space-x-3 cursor-pointer group"
          id="brand-logo"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.35)] border border-yellow-300/30 group-hover:scale-105 transition-transform duration-300">
            <span className="text-[#050B18] font-display font-extrabold text-lg tracking-wide">D</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-display font-bold text-white tracking-widest uppercase leading-none">
              DNA <span className="font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">MINISTERIAL</span>
            </h1>
            <span className="text-[9px] font-mono tracking-widest uppercase text-amber-500/80 leading-3">Comunidade & Liderança</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-2" id="nav-tabs">
          <button
            id="tab-home"
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-400 border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Home
          </button>
          <button
            id="tab-about"
            onClick={() => setActiveTab('about')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'about'
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-400 border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {t.btnKnow}
          </button>
          
          {hasCompletedAssessment && (
            <button
              id="tab-report"
              onClick={() => setActiveTab('assessment')}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'assessment'
                  ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-400 border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Relatório
            </button>
          )}

          <button
            id="tab-admin"
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'admin'
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-300 border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Espace Pastoral
          </button>
        </nav>

        {/* Localized Language Switcher */}
        <div className="flex items-center space-x-2" id="lang-selector">
          <div className="bg-[#0b1329] p-1 rounded-full flex space-x-1 border border-white/10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.4)]">
            {(['pt', 'en', 'fr'] as Language[]).map((lang) => (
              <button
                key={lang}
                id={`btn-lang-${lang}`}
                onClick={() => onLangChange(lang)}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold uppercase transition-all duration-200 ${
                  currentLang === lang
                    ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-[#050B18] shadow-md shadow-amber-500/20 font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
