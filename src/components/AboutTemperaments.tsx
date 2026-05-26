import React from 'react';
import { Language, TemperamentType } from '../types';
import { TEMPERAMENT_DETAILS, TRANSLATIONS } from '../data';
import { BookOpen, HelpCircle, Shield, Award, AlertTriangle, Lightbulb, Users } from 'lucide-react';

interface AboutTemperamentsProps {
  currentLang: Language;
}

export default function AboutTemperaments({ currentLang }: AboutTemperamentsProps) {
  const t = TRANSLATIONS[currentLang];
  const temperaments: TemperamentType[] = ['sanguine', 'choleric', 'melancholic', 'phlegmatic'];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="about-temperaments">
      {/* Title */}
      <div className="text-center mb-16 relative" id="about-header">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500 font-bold block mb-3">Antologia Cristã</span>
        <h2 className="text-3xl font-display font-extrabold tracking-tight text-white sm:text-5xl text-center">
          Os Quatro <span className="font-serif font-light italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">Temperamentos Clássicos</span>
        </h2>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-6" />
        <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 font-light leading-relaxed">
          Entenda como as forças da física antiga, a psicologia de traços comportamentais e o simbolismo dos elementos revelam o desenho original de Deus em cada vida.
        </p>
      </div>

      {/* Grid of Temperaments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="temperaments-grid">
        {temperaments.map((temp) => {
          const detail = TEMPERAMENT_DETAILS[temp];
          const traits = detail.keyTraits[currentLang] || [];
          const virtues = detail.virtues[currentLang] || [];
          const vulnerabilities = detail.vulnerabilities[currentLang] || [];

          return (
            <div 
              key={temp}
              id={`temp-card-${temp}`}
              className="bg-white/[0.02] backdrop-blur-lg rounded-3xl border border-white/10 overflow-hidden hover:border-amber-400/40 hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:shadow-[0_15px_40px_rgba(245,158,11,0.08)] group"
            >
              {/* Header Colored Band */}
              <div className={`h-1.5 bg-gradient-to-r ${detail.elementColor}`} />
              
              <div className="p-6 sm:p-10 flex-1 flex flex-col">
                {/* Symbol & Name */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-300" role="img" aria-label="element symbol">
                      {detail.elementSymbol}
                    </span>
                    <div>
                      <h3 className="text-2xl font-display font-bold text-white tracking-wide">
                        {detail.name[currentLang]}
                      </h3>
                      <p className="text-[10px] text-amber-400 font-mono uppercase tracking-widest mt-0.5">
                        Elemento {detail.element[currentLang]}
                      </p>
                    </div>
                  </div>
                  
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono font-medium text-slate-400 tracking-widest">
                    DNA {temp.toUpperCase()}
                  </div>
                </div>

                {/* Subtitle / Element Meaning */}
                <div className="bg-black/30 p-4 rounded-2xl border border-white/5 mb-6 text-xs text-slate-300 italic font-light leading-relaxed">
                  &ldquo;{detail.elementSymbolMeaning[currentLang]}&rdquo;
                </div>

                {/* Main Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                  {detail.description[currentLang]}
                </p>

                {/* Quick traits chips */}
                <div className="flex flex-wrap gap-2 mb-6" id={`traitchips-${temp}`}>
                  {traits.map((trait, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/5 text-amber-300 border border-amber-400/15"
                    >
                      {trait}
                    </span>
                  ))}
                </div>

                {/* Virtues and Vulnerabilities Split */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {/* Virtues */}
                  <div className="bg-emerald-500/[0.02] rounded-2xl p-5 border border-emerald-500/15">
                    <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
                      <Award className="w-4 h-4 shrink-0" />
                      <span>{t.strengths}</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-300 font-light leading-relaxed">
                      {virtues.map((v, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-500/80 mr-2 shrink-0">•</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Risks */}
                  <div className="bg-rose-500/[0.02] rounded-2xl p-5 border border-rose-500/15">
                    <div className="flex items-center space-x-2 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-3">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{t.weaknesses}</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-300 font-light leading-relaxed">
                      {vulnerabilities.map((vul, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-rose-500/80 mr-2 shrink-0">•</span>
                          <span>{vul}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Style & Leadership */}
                <div className="mt-auto border-t border-white/5 pt-6 space-y-4">
                  <div className="flex gap-4">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 h-fit">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Estilo de Atuação</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1 font-light">
                        {detail.styleDescription[currentLang]}
                      </p>
                    </div>
                  </div>

                  {/* Character Highlight */}
                  <div className="bg-black/40 rounded-2xl p-4 border border-white/5 flex items-start gap-4 mt-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500/10 to-yellow-500/20 flex items-center justify-center border border-yellow-500/15 shrink-0 shadow-lg">
                      <Users className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-400 tracking-wide">
                        Espelho Bíblico: {detail.character.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5 font-light">
                        {detail.character.description[currentLang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
