import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, ScoreBreakdown, Language, TemperamentType } from './types';
import { TRANSLATIONS, TEMPERAMENT_DETAILS, MINISTRIES } from './data';
import Header from './components/Header';
import AboutTemperaments from './components/AboutTemperaments';
import OnboardingForm from './components/OnboardingForm';
import Assessment from './components/Assessment';
import ResultDashboard from './components/ResultDashboard';
import PastoralAdmin from './components/PastoralAdmin';
import { 
  PlusCircle, BookOpen, Compass, Users, Sparkles, 
  ChevronRight, Heart, HeartHandshake, ShieldCheck, HelpCircle 
} from 'lucide-react';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('pt');
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'assessment' | 'admin' | 'ministries'>('home');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [scores, setScores] = useState<ScoreBreakdown | null>(null);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const t = TRANSLATIONS[currentLang];

  // Auto detect primary and secondary temperaments based on scores
  const getTopTwoTemperaments = (scs: ScoreBreakdown): { primary: TemperamentType; secondary: TemperamentType } => {
    const keys: (keyof ScoreBreakdown)[] = ['sanguine', 'choleric', 'melancholic', 'phlegmatic'];
    const sorted = [...keys].sort((a, b) => scs[b] - scs[a]);
    return {
      primary: sorted[0] as TemperamentType,
      secondary: sorted[1] as TemperamentType
    };
  };

  const currentPrimarySecondary = scores ? getTopTwoTemperaments(scores) : { primary: 'sanguine' as TemperamentType, secondary: 'phlegmatic' as TemperamentType };

  const handleProfileSubmit = (prof: UserProfile) => {
    setProfile(prof);
  };

  const handleAssessmentFinish = (finalScores: ScoreBreakdown) => {
    setScores(finalScores);
    setHasCompleted(true);
    setActiveTab('assessment');
  };

  // Push user results to server directory dynamically
  const handleRegisterMember = async (achievementCount: number) => {
    if (!profile || !scores) return;
    const { primary, secondary } = getTopTwoTemperaments(scores);

    try {
      await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          email: profile.email,
          phone: profile.phone || '',
          church: profile.church,
          age: profile.age,
          gender: profile.gender || '',
          scoreBreakdown: scores,
          primary,
          secondary
        })
      });
    } catch (err) {
      console.error('Failed to post finished assessment to backend databases:', err);
    }
  };

  const handleEnterAsGuest = () => {
    setProfile({
      name: currentLang === 'pt' ? 'Visitante da Fé' : currentLang === 'fr' ? 'Visiteur de Foi' : 'Faith Visitor',
      email: 'visitante@dna.com',
      church: 'Minha Comunidade Local',
      age: 28,
      gender: 'other'
    });
  };

  const handleResetAssessment = () => {
    setScores(null);
    setProfile(null);
    setHasCompleted(false);
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-[#050B18] text-gray-100 font-sans antialiased relative overflow-hidden selection:bg-amber-500/30 selection:text-amber-200" id="dynamic-app-shell">
      {/* Immersive background texture - Starry night overlay and blur halos */}
      <div className="absolute inset-0 bg-celestial-stars pointer-events-none z-0" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Dynamic Header */}
      <Header
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasCompletedAssessment={hasCompleted}
      />

      <main className="pb-24 relative z-10" id="view-router">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME LANDING PAGE */}
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-center justify-center text-center relative"
              id="homepage-view"
            >
              {/* Backlight background bloom */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

              {/* Main title banner */}
              <div className="max-w-4xl space-y-8 relative">
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 text-amber-300 border border-amber-500/25 shadow-[0_0_15px_rgba(245,158,11,0.15)] font-mono">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400" />
                  <span>Teoria dos 4 Temperamentos Clássicos & Vocação</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-[#F8FAFC] tracking-tight leading-[1.1] max-w-5xl mx-auto">
                  {currentLang === 'pt' ? (
                    <>
                      Descubra o seu <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">DNA Ministerial</span>
                    </>
                  ) : currentLang === 'fr' ? (
                    <>
                      Découvrez votre <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">ADN Ministériel</span>
                    </>
                  ) : (
                    <>
                      Discover your <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">Ministerial DNA</span>
                    </>
                  )}
                </h1>
                
                <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
                  {t.homeSubtitle}
                </p>

                {/* Main CTA buttons grids */}
                <div className="pt-10 flex flex-wrap gap-4 justify-center items-center" id="home-ctas">
                  <button
                    id="btn-trigger-test"
                    onClick={() => {
                      setActiveTab('assessment');
                    }}
                    className="px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 hover:from-amber-300 hover:to-yellow-500 text-[#050B18] text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(245,158,11,0.3)] hover:shadow-[0_4px_30px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <PlusCircle className="w-4 h-4 text-[#050B18]" />
                    <span>{hasCompleted ? t.viewResultButton : t.btnStart}</span>
                  </button>

                  <button
                    id="btn-trigger-about"
                    onClick={() => setActiveTab('about')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-amber-400/30 text-slate-200 hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{t.btnKnow}</span>
                  </button>

                  <button
                    id="btn-trigger-ministries"
                    onClick={() => setActiveTab('ministries')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-amber-400/30 text-slate-200 hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <Compass className="w-4 h-4" />
                    <span>{t.btnMinistries}</span>
                  </button>

                  <button
                    id="btn-trigger-admin"
                    onClick={() => setActiveTab('admin')}
                    className="px-8 py-4 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 hover:border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5 animate-pulse"
                  >
                    <Users className="w-4 h-4" />
                    <span>{t.btnPastoral}</span>
                  </button>
                </div>
              </div>

              {/* Three key pillars feature overview highlight grids */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full mt-28 border-t border-white/10 pt-20 text-left relative" id="feature-highlights">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                
                <div className="p-6 bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm rounded-2xl border border-white/5 hover:border-amber-400/35 transition-all duration-300 group shadow-lg">
                  <div className="inline-flex p-3 rounded-xl bg-amber-500/10 text-amber-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-display font-bold text-white tracking-wide uppercase">Diagnóstico Profundo</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2.5 font-light">
                    União entre psicologia comportamental científica e a teoria milenar dos temperamentos clássicos.
                  </p>
                </div>

                <div className="p-6 bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm rounded-2xl border border-white/5 hover:border-amber-400/35 transition-all duration-300 group shadow-lg">
                  <div className="inline-flex p-3 rounded-xl bg-amber-500/10 text-amber-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-display font-bold text-white tracking-wide uppercase">Vocação Prática</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2.5 font-light">
                    Não fazemos testes vagos. Encontre as lacunas e ministérios reais da igreja que mais se adaptam a quem você é.
                  </p>
                </div>

                <div className="p-6 bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm rounded-2xl border border-white/5 hover:border-amber-400/35 transition-all duration-300 group shadow-lg">
                  <div className="inline-flex p-3 rounded-xl bg-amber-500/10 text-amber-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-display font-bold text-white tracking-wide uppercase">Liderança Prática</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2.5 font-light">
                    Espaço para pastores gerarem equipes simétricas, mapeando dons e equilibrando temperamentos em harmonia.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: GENERAL INFORMATION ABOUT 4 TEMPERAMENTS */}
          {activeTab === 'about' && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              id="about-view"
            >
              <AboutTemperaments currentLang={currentLang} />
            </motion.div>
          )}

          {/* TAB 3: MINISTERIAL VOCATION INDEX REFERENCE LIBRARY */}
          {activeTab === 'ministries' && (
            <motion.div
              key="ministries-tab"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8"
              id="ministries-reference-library"
            >
              <div className="text-center md:text-left mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-sans">
                  Índice de Ministérios Recomendados
                </h2>
                <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                  Consulte os parâmetros de encaixe, dons associados e perfis de temperamento ideais traçados para cada área de serviço.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="ministries-library-grid">
                {Object.values(MINISTRIES).map((min) => (
                  <div key={min.id} className="bg-[#0e1d3e]/50 border border-white/5 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <h3 className="text-base font-bold text-amber-400 uppercase tracking-tight font-sans">
                        {min.name[currentLang]}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 font-mono text-gray-400 uppercase">
                        {min.id}
                      </span>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">
                      {min.description[currentLang]}
                    </p>

                    <div className="bg-black/20 p-3 rounded-lg border border-white/5 text-xs">
                      <span className="font-bold text-[#f3f4f6] block mb-1">Dons Espirituais Primários:</span>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {min.primaryGifts[currentLang].map((g, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-[#10234a] text-amber-300 font-mono text-[9px]">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-xs flex items-center justify-between pt-2">
                      <span className="text-gray-400">Temperamentos Ideais:</span>
                      <div className="flex gap-2">
                        {min.compatibleTemperaments.map((temp) => (
                          <span key={temp} className="px-2 py-0.5 rounded text-[9px] font-mono leading-none bg-[#14264e] border border-amber-400/15 uppercase text-amber-400">
                            {TEMPERAMENT_DETAILS[temp].name[currentLang]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: DYNAMIC FLOW ASSESSMENT (OR ONBOARDING FIRST) */}
          {activeTab === 'assessment' && (
            <motion.div
              key="assessment-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="assessment-view-port"
            >
              {!profile ? (
                <OnboardingForm
                  currentLang={currentLang}
                  onSubmit={handleProfileSubmit}
                  onEnterAsGuest={handleEnterAsGuest}
                />
              ) : !scores ? (
                <Assessment
                  currentLang={currentLang}
                  onFinish={handleAssessmentFinish}
                />
              ) : (
                <ResultDashboard
                  currentLang={currentLang}
                  scores={scores}
                  profile={profile}
                  primary={currentPrimarySecondary.primary}
                  secondary={currentPrimarySecondary.secondary}
                  onReset={handleResetAssessment}
                  onRegisterMember={handleRegisterMember}
                />
              )}
            </motion.div>
          )}

          {/* TAB 5: PASTORAL ADMINISTRATIVE CONTROL PANEL */}
          {activeTab === 'admin' && (
            <motion.div
              key="admin-tab"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
              id="admin-view-port"
            >
              <PastoralAdmin currentLang={currentLang} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
