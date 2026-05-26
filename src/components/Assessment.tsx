import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, Language, ScoreBreakdown } from '../types';
import { QUESTIONS } from '../questions';
import { TRANSLATIONS } from '../data';
import { Sparkles, ArrowLeft, ArrowRight, Award, Zap, HelpCircle } from 'lucide-react';

interface AssessmentProps {
  currentLang: Language;
  onFinish: (scores: ScoreBreakdown) => void;
}

export default function Assessment({ currentLang, onFinish }: AssessmentProps) {
  const t = TRANSLATIONS[currentLang];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const currentQuestion = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  const handleSelectOption = (idx: number) => {
    setAnswers({ ...answers, [currentQuestion.id]: idx });
  };

  const handleNext = () => {
    if (answers[currentQuestion.id] === undefined) return;
    if (isLastQuestion) {
      calculateAndSubmit();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const calculateAndSubmit = () => {
    const rawScores = { sanguine: 0, choleric: 0, melancholic: 0, phlegmatic: 0 };
    
    QUESTIONS.forEach((q) => {
      const selectedOptionIdx = answers[q.id];
      if (selectedOptionIdx !== undefined) {
        const option = q.options[selectedOptionIdx];
        if (option && option.scores) {
          if (option.scores.sanguine) rawScores.sanguine += option.scores.sanguine;
          if (option.scores.choleric) rawScores.choleric += option.scores.choleric;
          if (option.scores.melancholic) rawScores.melancholic += option.scores.melancholic;
          if (option.scores.phlegmatic) rawScores.phlegmatic += option.scores.phlegmatic;
        }
      }
    });

    const sum = rawScores.sanguine + rawScores.choleric + rawScores.melancholic + rawScores.phlegmatic;
    const finalScores: ScoreBreakdown = {
      sanguine: sum > 0 ? Math.round((rawScores.sanguine / sum) * 100) : 25,
      choleric: sum > 0 ? Math.round((rawScores.choleric / sum) * 100) : 25,
      melancholic: sum > 0 ? Math.round((rawScores.melancholic / sum) * 100) : 25,
      phlegmatic: sum > 0 ? Math.round((rawScores.phlegmatic / sum) * 100) : 25,
    };

    // To prevent rounding errors from not totaling 100, normalize the largest factor
    const total = finalScores.sanguine + finalScores.choleric + finalScores.melancholic + finalScores.phlegmatic;
    if (total !== 100) {
      const difference = 100 - total;
      const keys: (keyof ScoreBreakdown)[] = ['sanguine', 'choleric', 'melancholic', 'phlegmatic'];
      let maxKey = keys[0];
      keys.forEach((k) => {
        if (finalScores[k] > finalScores[maxKey]) {
          maxKey = k;
        }
      });
      finalScores[maxKey] += difference;
    }

    onFinish(finalScores);
  };

  const progressPercent = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);
  const isOptionSelected = answers[currentQuestion.id] !== undefined;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12" id="assessment-container">
      {/* Quiz Progress Header */}
      <div className="bg-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 p-5 mb-8 shadow-lg" id="progress-panel">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2.5">
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Zap className="w-4 h-4 text-amber-400" />
            </span>
            <span className="text-xs font-bold text-slate-300 font-mono tracking-widest uppercase">
              {t.questionOf.replace('{current}', (currentIndex + 1).toString()).replace('{total}', QUESTIONS.length.toString())}
            </span>
          </div>
          <span className="text-[10px] font-bold text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            {progressPercent}%
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-white/5 p-[1px]">
          <motion.div 
            className="bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/[0.02] backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative overflow-hidden"
          id={`question-box-${currentQuestion.id}`}
        >
          <div className="absolute top-[-5px] left-[30px] w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          {/* Section Indicator */}
          <div className="flex items-center space-x-2 px-3.5 py-1 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 mb-6 uppercase tracking-widest font-mono max-w-max">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>{currentQuestion.categoryTitle[currentLang]}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-display font-bold text-white tracking-wide leading-relaxed mb-8">
            {currentQuestion.text[currentLang]}
          </h3>

          {/* Options List */}
          <div className="space-y-4" id={`options-container`}>
            {currentQuestion.options.map((option, idx) => {
              const selectedIdx = answers[currentQuestion.id];
              const isSelected = selectedIdx === idx;

              return (
                <button
                  key={idx}
                  id={`opt-${currentQuestion.id}-${idx}`}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed transition-all duration-300 cursor-pointer flex items-start gap-4 transform active:scale-[0.99] select-none ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-400 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.08)]'
                      : 'bg-[#050B18]/40 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full border shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                    isSelected ? 'border-amber-400 bg-amber-400/20' : 'border-slate-500'
                  }`}>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400 animate-scale-up" />}
                  </span>
                  <span className="font-light">{option.text[currentLang]}</span>
                </button>
              );
            })}
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/10" id="assessment-nav">
            <button
              id="btn-nav-back"
              onClick={handleBack}
              disabled={currentIndex === 0}
              className={`px-5 py-3 text-xs font-semibold rounded-full flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                currentIndex === 0
                  ? 'text-slate-600 cursor-not-allowed opacity-30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>

            <button
              id="btn-nav-next"
              onClick={handleNext}
              disabled={!isOptionSelected}
              className={`px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                isOptionSelected
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-[#050B18] hover:brightness-110 shadow-[0_4px_15px_rgba(245,158,11,0.25)]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>{isLastQuestion ? t.finish : t.next}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
