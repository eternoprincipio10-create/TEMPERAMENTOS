import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScoreBreakdown, TemperamentType, Language, UserProfile, Achievement } from '../types';
import { TEMPERAMENT_DETAILS, MINISTRIES, TRANSLATIONS, ACHIEVEMENTS } from '../data';
import { 
  Sparkles, Award, Compass, Shield, Users, 
  Printer, ArrowRight, Share2, Clipboard, Globe,
  RefreshCw, CheckCircle2, ChevronRight, MessageSquareQuote, Heart, Lightbulb
} from 'lucide-react';

interface ResultDashboardProps {
  currentLang: Language;
  scores: ScoreBreakdown;
  profile: UserProfile;
  primary: TemperamentType;
  secondary: TemperamentType;
  onReset: () => void;
  onRegisterMember: (achievementCount: number) => void;
}

export default function ResultDashboard({
  currentLang,
  scores,
  profile,
  primary,
  secondary,
  onReset,
  onRegisterMember
}: ResultDashboardProps) {
  const t = TRANSLATIONS[currentLang];
  const [aiFeedback, setAiFeedback] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localAchievements, setLocalAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const registerCalledRef = useRef(false);

  const primaryDetail = TEMPERAMENT_DETAILS[primary];
  const secondaryDetail = TEMPERAMENT_DETAILS[secondary];

  // Fetch smart analysis once on mount
  useEffect(() => {
    async function fetchAiAnalysis() {
      setIsLoadingAi(true);
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scores,
            primary,
            secondary,
            profile,
            language: currentLang
          })
        });
        const data = await res.json();
        if (data.result) {
          setAiFeedback(data.result);
          
          // Unlock AI achievement & match achievements
          setLocalAchievements((prev) =>
            prev.map((ach) => {
              if (ach.id === 'test_done' || ach.id === 'element_unlocked' || ach.id === 'ai_analysis' || ach.id === 'ministerial_match') {
                return { ...ach, completed: true };
              }
              return ach;
            })
          );
        }
      } catch (err) {
        console.error('Failed to analyze DNA with Gemini API:', err);
      } finally {
        setIsLoadingAi(false);
      }
    }
    fetchAiAnalysis();
  }, [scores, primary, secondary, profile, currentLang]);

  // Push user to Pastoral board once when AI feedback is completed
  useEffect(() => {
    if (aiFeedback && !registerCalledRef.current) {
      registerCalledRef.current = true;
      // Triggers parent to post to /api/members so they appear in Pastoral directory
      onRegisterMember(5);
    }
  }, [aiFeedback, onRegisterMember]);

  // Handle printer action safely
  const handlePrint = () => {
    window.print();
  };

  // Copy results summary
  const handleCopy = () => {
    const summaryText = `🧬 MEU DNA MINISTERIAL 🧬
Nome: ${profile.name}
Temperamento Dominante: ${primaryDetail.name[currentLang]} (${primaryDetail.element[currentLang]})
Temperamento Secundário: ${secondaryDetail.name[currentLang]} (${secondaryDetail.element[currentLang]})

Pontuação:
• Sanguíneo: ${scores.sanguine}%
• Colérico: ${scores.choleric}%
• Melancólico: ${scores.melancholic}%
• Fleumático: ${scores.phlegmatic}%

Descubra seu DNA Ministerial também!`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Calculate coordinates for custom SVG polar charts representing the 4 dimensions
  const center = 100;
  const maxVal = 100;
  const radius = 70;

  // Key order for SVG polygon: Sanguine (Top), Choleric (Right), Melancholic (Bottom), Phlegmatic (Left)
  const getPointCoors = (val: number, angleDeg: number) => {
    const angleRad = (angleDeg - 90) * (Math.PI / 180);
    const r = (val / maxVal) * radius;
    const x = center + r * Math.cos(angleRad);
    const y = center + r * Math.sin(angleRad);
    return `${x},${y}`;
  };

  const polyPoints = [
    getPointCoors(scores.sanguine, 0),     // Air / Top
    getPointCoors(scores.choleric, 90),    // Fire / Right
    getPointCoors(scores.melancholic, 180),// Earth / Bottom
    getPointCoors(scores.phlegmatic, 270)  // Water / Left
  ].join(' ');

  // Filter ministries for compatibility matches
  const matchedMinistries = Object.values(MINISTRIES).filter((m) =>
    m.compatibleTemperaments.includes(primary) || m.compatibleTemperaments.includes(secondary)
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10" id="results-dashboard-root">
      
      {/* Outer wrapper that remains printable */}
      <div id="section-to-print" className="space-y-10">
        {/* Success header card */}
        <div className="bg-gradient-to-tr from-[#0a1128]/95 via-[#0e1d3e]/80 to-[#122552]/40 p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-amber-500/10 rounded-full blur-[80px]" />
          <div className="text-center sm:text-left relative z-10">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-[9px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/25 mb-4 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              <span>{t.scoresReady}</span>
            </div>
            <h2 className="text-3xl font-display font-extrabold text-white tracking-widest uppercase leading-none">
              {profile.name}
            </h2>
            <p className="text-xs text-slate-400 mt-2 font-mono uppercase tracking-widest">
              {profile.church} • {profile.age} {t.age.toLowerCase()}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center print:hidden relative z-10">
            <button
              id="btn-export-pdf"
              onClick={handlePrint}
              className="px-6 py-3 border border-white/10 hover:border-amber-400/40 hover:bg-white/5 text-slate-300 hover:text-white rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {t.exportPdf}
            </button>
            <button
              id="btn-reset-test"
              onClick={onReset}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-[#050B18] rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:brightness-110 flex items-center gap-2 cursor-pointer shadow-[0_4px_15px_rgba(245,158,11,0.2)]"
            >
              <RefreshCw className="w-4 h-4 text-[#050B18]" />
              {t.resetTest}
            </button>
          </div>
        </div>

        {/* Dynamic score summary grids */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Custom Polar Graph */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[360px] shadow-lg">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8] mb-6 font-mono">
              {t.membersDistribution}
            </h3>
            
            {/* SVG Visual Radar Graph */}
            <div className="w-52 h-52 relative mb-2">
              <svg className="w-full h-full transform -rotate-45" viewBox="0 0 200 200">
                {/* Axis lines */}
                <line x1="100" y1="30" x2="100" y2="170" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="30" y1="100" x2="170" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                {/* Reference helper Rings */}
                <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.06)" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(255,255,255,0.06)" />
                <circle cx="100" cy="100" r="25" fill="none" stroke="rgba(255,255,255,0.06)" />

                {/* Score Area Fill with Gradient */}
                <polygon 
                  points={polyPoints} 
                  fill="rgba(251, 191, 36, 0.23)" 
                  stroke="#fbbf24" 
                  strokeWidth="2.5" 
                  strokeLinejoin="round"
                />

                {/* Axes label markers */}
                <circle cx={getPointCoors(scores.sanguine, 0).split(',')[0]} cy={getPointCoors(scores.sanguine, 0).split(',')[1]} r="4" fill="#60a5fa" />
                <circle cx={getPointCoors(scores.choleric, 90).split(',')[0]} cy={getPointCoors(scores.choleric, 90).split(',')[1]} r="4" fill="#f59e0b" />
                <circle cx={getPointCoors(scores.melancholic, 180).split(',')[0]} cy={getPointCoors(scores.melancholic, 180).split(',')[1]} r="4" fill="#b45309" />
                <circle cx={getPointCoors(scores.phlegmatic, 270).split(',')[0]} cy={getPointCoors(scores.phlegmatic, 270).split(',')[1]} r="4" fill="#3b82f6" />
              </svg>

              {/* Outside labels positioned over SVG overlay absolute coordinates */}
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 text-[9px] font-mono uppercase font-bold text-sky-400">Sanguíneo (Ar)</div>
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[9px] font-mono uppercase font-bold text-[#b45309]">Melancólico (Terra)</div>
              <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 text-[9px] font-mono uppercase font-bold text-amber-500">Colérico (Fogo)</div>
              <div className="absolute top-1/2 -left-3 transform -translate-y-1/2 text-[9px] font-mono uppercase font-bold text-blue-400 font-mono">Fleumático (Água)</div>
            </div>

            {/* Micro percentages display footer */}
            <div className="grid grid-cols-4 gap-2.5 w-full mt-6 text-xs">
              <div className="bg-sky-500/[0.02] p-2.5 rounded-xl border border-sky-400/15">
                <p className="text-[9px] text-slate-400 font-mono uppercase font-bold">SAN</p>
                <p className="text-sm font-bold text-sky-400 font-mono">{scores.sanguine}%</p>
              </div>
              <div className="bg-amber-500/[0.02] p-2.5 rounded-xl border border-amber-400/15">
                <p className="text-[9px] text-slate-400 font-mono uppercase font-bold">COL</p>
                <p className="text-sm font-bold text-amber-400 font-mono">{scores.choleric}%</p>
              </div>
              <div className="bg-[#b45309]/[0.02] p-2.5 rounded-xl border border-[#b45309]/15">
                <p className="text-[9px] text-slate-400 font-mono uppercase font-bold">MEL</p>
                <p className="text-sm font-bold text-[#fb923c] font-mono">{scores.melancholic}%</p>
              </div>
              <div className="bg-blue-500/[0.02] p-2.5 rounded-xl border border-blue-400/15">
                <p className="text-[9px] text-slate-400 font-mono uppercase font-bold">FLE</p>
                <p className="text-sm font-bold text-blue-400 font-mono">{scores.phlegmatic}%</p>
              </div>
            </div>
          </div>

          {/* MIDDLE COLUMN: Dominant & Secondary traits overview with elements symbolism */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:col-span-2 flex flex-col justify-between space-y-6 shadow-lg">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8] font-mono border-b border-white/10 pb-3">
              Sua Fórmula DNA
            </h3>

            {/* Split primary and secondary elements row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary Element Symbol */}
              <div className="bg-black/30 p-5 rounded-2xl border border-yellow-500/10 relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-12 h-[2px] bg-gradient-to-r ${primaryDetail.elementColor}`} />
                <div className="flex items-center space-x-3">
                  <span className="text-3xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]">{primaryDetail.elementSymbol}</span>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase text-[#fbbf24] font-bold tracking-widest leading-none">
                      {t.dominantTemperament}
                    </h4>
                    <span className="text-lg font-display font-bold text-white leading-tight">{primaryDetail.name[currentLang]}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-450 font-mono uppercase mt-3 tracking-wider">
                  Elemento: <span className="text-slate-200 font-semibold">{primaryDetail.element[currentLang]}</span>
                </p>
                <p className="text-[11px] text-slate-300 italic leading-relaxed mt-2 font-light">
                  &ldquo;{primaryDetail.elementSymbolMeaning[currentLang]}&rdquo;
                </p>
              </div>

              {/* Secondary Element Symbol */}
              <div className="bg-black/30 p-5 rounded-2xl border border-white/10 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-12 h-[2px] bg-gradient-to-r ${secondaryDetail.elementColor}`} />
                <div className="flex items-center space-x-3">
                  <span className="text-3xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]">{secondaryDetail.elementSymbol}</span>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase text-slate-400 tracking-widest leading-none">
                      {t.secondaryTemperament}
                    </h4>
                    <span className="text-lg font-display font-bold text-white leading-tight">{secondaryDetail.name[currentLang]}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-450 font-mono uppercase mt-3 tracking-wider">
                  Elemento: <span className="text-slate-200 font-semibold">{secondaryDetail.element[currentLang]}</span>
                </p>
                <p className="text-[11px] text-slate-300 italic leading-relaxed mt-2 font-light">
                  &ldquo;{secondaryDetail.elementSymbolMeaning[currentLang]}&rdquo;
                </p>
              </div>
            </div>

            {/* Traits Bullet point virtues */}
            <div className="bg-black/40 rounded-2xl p-5 border border-white/5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-3">
                <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="tracking-wider">{t.keyVirtues} ({primaryDetail.name[currentLang]})</span>
              </h4>
              <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-300">
                {(primaryDetail.virtues[currentLang] || []).map((virtue, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-light">{virtue}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sharing tools */}
            <div className="flex items-center justify-between pt-5 border-t border-white/10 text-xs print:hidden">
              <span className="text-slate-400 font-light">Gostaria de compartilhar seus resultados?</span>
              <button
                id="btn-copy-results"
                onClick={handleCopy}
                className="px-5 py-2.5 border border-white/10 hover:border-amber-400/40 hover:bg-white/5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#facc15] flex items-center gap-2 transition-all duration-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-450 animate-scale-up" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-4 h-4" />
                    <span>Copiar Resultados</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Gemini Smart Pastoral Counseling Reflection */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl" id="pastoral-reflection">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-400 to-yellow-600" />
          <div className="flex items-center space-x-3.5 mb-6">
            <span className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 shrink-0">
              <MessageSquareQuote className="w-6 h-6" />
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#94A3B8] font-mono leading-none">
                {t.pastoralFeedbackTitle}
              </h3>
              <p className="text-[10px] text-amber-500/80 uppercase tracking-widest font-mono mt-1">Análise Exclusiva DNA IA</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoadingAi ? (
              <motion.div 
                key="loading-ai"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 space-y-4"
                id="ai-loader"
              >
                <div className="w-9 h-9 rounded-full border-2 border-amber-450/10 border-t-amber-450 animate-spin" />
                <div className="text-center space-y-1">
                  <p className="text-xs font-bold text-white font-mono tracking-wider">{t.generatingAiFeedback}</p>
                  <p className="text-[10px] text-slate-400 italic">"Estudando seus padrões comportamentais com base teológica..."</p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="content-ai"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="prose prose-invert prose-xs text-xs sm:text-sm text-slate-300 leading-relaxed font-sans space-y-3"
                id="ai-content"
              >
                <div className="whitespace-pre-line bg-black/40 p-5 sm:p-6 rounded-2xl border border-white/5 leading-relaxed font-sans shadow-inner font-light text-slate-200">
                  {aiFeedback || `Olá, ${profile.name}! Estamos processando suas coordenadas e dons espirituais de forma hermenêutica cristã...`}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SECTION: Deep Biblical Characters Comparison */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-xl" id="biblical-comparison">
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-orange-400 text-2xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">📜</span>
            <h3 className="text-lg font-display font-bold text-white tracking-wide">
              {t.biblicalRelation}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Mirror Bio layout */}
            <div className="md:col-span-2 bg-gradient-to-tr from-[#0b1329]/80 to-[#122552]/40 p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-[9px] font-mono uppercase text-[#fbbf24] font-bold tracking-widest block mb-1">
                  ESPELHO BÍBLICO
                </span>
                <h4 className="text-2xl font-serif font-black text-white mt-1">
                  Apóstolo {primaryDetail.character.name}
                </h4>
                <p className="text-[10px] text-amber-500/90 font-mono uppercase tracking-wider mt-1 font-bold">
                  Perfil: {primaryDetail.character.temperament}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed mt-5 font-light">
                  {primaryDetail.character.description[currentLang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-[9.5px] font-mono uppercase tracking-wider text-slate-405 font-bold">
                1 Coríntios 12:4-6
              </div>
            </div>

            {/* Strengths & Growth Bullet points */}
            <div className="md:col-span-3 space-y-4">
              {/* Strong qualities of biblical Character */}
              <div className="bg-black/35 p-5 rounded-2xl border border-white/5 text-xs">
                <h5 className="font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  Forças & Virtudes Observadas
                </h5>
                <ul className="space-y-2 text-slate-300">
                  {primaryDetail.character.strengths[currentLang].map((str, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-light">{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weak spots / Pitfalls */}
              <div className="bg-black/35 p-5 rounded-2xl border border-white/5 text-xs">
                <h5 className="font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                  Vulnerabilidades do Caráter
                </h5>
                <ul className="space-y-2 text-slate-300">
                  {primaryDetail.character.weaknesses[currentLang].map((weak, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span className="font-light">{weak}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical growth rules inspired by the bib match */}
              <div className="bg-amber-500/[0.02] p-5 rounded-2xl border border-amber-500/15 text-xs">
                <h5 className="font-bold text-amber-550 uppercase tracking-wider flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                  Lições Práticas Para Sua Vida
                </h5>
                <ul className="space-y-2 text-slate-200 bg-transparent">
                  {primaryDetail.character.lessons[currentLang].map((lesson, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-500 font-mono font-bold mr-2 shrink-0">{i+1}.</span>
                      <span className="font-light">{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: Recommended Church Ministries Match Panel */}
        <div id="recommended-ministries" className="space-y-6">
          <div className="flex items-center space-x-3">
            <span className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 shrink-0">
              <Compass className="w-6 h-6" />
            </span>
            <h3 className="text-lg font-display font-bold text-white tracking-wide">
              {t.recommendations}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="ministry-matches-container">
            {matchedMinistries.map((min) => (
              <div 
                key={min.id}
                id={`ministry-${min.id}`}
                className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <h4 className="text-base font-display font-extrabold text-[#facc15] tracking-wide">
                      {min.name[currentLang]}
                    </h4>
                    <span className="px-3 py-1 rounded-full text-[9px] font-mono bg-amber-550/10 text-amber-300 border border-amber-550/20 tracking-widest uppercase">
                      MATCH
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4 font-light">
                    {min.description[currentLang]}
                  </p>

                  {/* Why fits section */}
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5 text-xs mb-4">
                    <span className="font-bold text-amber-300 block mb-1 font-mono uppercase tracking-wider text-[10px]">{t.whyThisMinistry}:</span>
                    <p className="text-slate-400 leading-relaxed font-light">{min.whyFits[currentLang]}</p>
                  </div>
                </div>

                {/* Primary Gift icons footer */}
                <div className="pt-3.5 border-t border-white/10">
                  <span className="text-[9.5px] font-mono uppercase tracking-wider text-slate-400 block mb-2 font-bold">
                    Dons Predominantes Compatíveis
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {min.primaryGifts[currentLang].map((gift, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 rounded-full text-[10px] font-mono bg-[#0c1329] border border-white/5 text-slate-305 font-light"
                      >
                        {gift}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: Spiritual Achievements / Badges gamification panel */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-xl" id="spiritual-badges">
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-amber-400 text-2xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">🥇</span>
            <h3 className="text-lg font-display font-bold text-white tracking-wide">
              {t.achievementsUnlocked}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {localAchievements.map((ach) => (
              <div 
                key={ach.id}
                id={`badge-${ach.id}`}
                className={`p-5 rounded-2xl border text-center flex flex-col items-center justify-between gap-3 transition-all duration-300 ${
                  ach.completed 
                    ? 'bg-gradient-to-tr from-[#050b18]/80 to-[#122552]/40 border-amber-400/30 text-white shadow-lg' 
                    : 'bg-[#091124]/20 border-white/5 text-gray-600 opacity-40'
                }`}
              >
                <span className={`text-4xl transition-transform duration-300 ${ach.completed ? 'scale-105 filter drop-shadow-[0_4px_8px_rgba(245,158,11,0.25)]' : 'grayscale'}`}>
                  {ach.icon}
                </span>
                <div>
                  <h4 className="text-xs font-bold tracking-wide line-clamp-1">
                    {ach.title[currentLang]}
                  </h4>
                  <p className="text-[10px] text-slate-400 leading-snug mt-1.5 line-clamp-2 font-light">
                    {ach.description[currentLang]}
                  </p>
                </div>
                {ach.completed && (
                  <span className="text-[8px] font-mono font-bold tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase">
                    Uncloked
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action items / Plan for Growth blueprint */}
        <div className="bg-amber-500/[0.02] border border-amber-500/15 rounded-3xl p-8 sm:p-10 relative overflow-hidden" id="growth-blueprint">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.02] rounded-full blur-2xl" />
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-[#fbbf24] font-bold text-xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">💡</span>
            <h3 className="text-lg font-display font-bold text-white tracking-wide">
              {t.growthJourney}
            </h3>
          </div>
          
          <div className="space-y-5 text-sm text-slate-300" id="growth-blueprint-rows">
            <div className="flex gap-4">
              <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-inner">1</span>
              <div>
                <b className="text-[#facc15] font-semibold">Autocompreensão de Atos Diários: </b>
                <span className="font-light">Reflita sobre como as forças do seu temperamento predominante ({primaryDetail.name[currentLang]}) influenciaram suas reações emocionais sob pressão nas últimas 48 horas.</span>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-inner">2</span>
              <div>
                <b className="text-[#facc15] font-semibold">Alinhamento Ministerial Ativo: </b>
                <span className="font-light font-sans">Agende uma conversa pastoral informal com a coordenação de liderança na sua igreja local para conversar sobre como iniciar ou somar forças em atividades de {matchedMinistries[0]?.name[currentLang]}.</span>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-inner">3</span>
              <div>
                <b className="text-[#facc15] font-semibold">Exercício Pastoral Espiritual: </b>
                <span className="font-light">{primaryDetail.pastoralAdvice[currentLang]}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
