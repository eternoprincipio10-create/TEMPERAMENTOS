import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../data';
import { BookOpen, User, Mail, Phone, Home, Sparkles, CheckCircle2 } from 'lucide-react';

interface OnboardingFormProps {
  currentLang: Language;
  onSubmit: (profile: UserProfile) => void;
  onEnterAsGuest: () => void;
}

export default function OnboardingForm({
  currentLang,
  onSubmit,
  onEnterAsGuest
}: OnboardingFormProps) {
  const t = TRANSLATIONS[currentLang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [church, setChurch] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState('');
  const [error, setError] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(currentLang === 'pt' ? 'Por favor, insira o seu nome.' : 'Please enter your name.');
      return;
    }
    if (!email.trim()) {
      setError(currentLang === 'pt' ? 'Por favor, insira o seu e-mail.' : 'Please enter your email.');
      return;
    }
    if (!church.trim()) {
      setError(currentLang === 'pt' ? 'Por favor, indique sua congregação/unidade.' : 'Please enter your church name.');
      return;
    }
    if (!age || Number(age) <= 0) {
      setError(currentLang === 'pt' ? 'Por favor, insira uma idade válida.' : 'Please enter a valid age.');
      return;
    }

    setError('');
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      church: church.trim(),
      age: Number(age),
      gender: gender || undefined
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12" id="onboarding-form-root">
      <div className="bg-white/[0.02] backdrop-blur-2xl rounded-3xl border border-white/10 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">
        <div className="absolute top-[-5px] right-[20px] w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        {/* Step Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 mb-6 uppercase tracking-widest font-mono">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400" />
          <span>{t.createAccount}</span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-display font-bold text-white tracking-wide">
          {t.createAccount}
        </h3>
        <p className="text-xs text-slate-350 mt-2 leading-relaxed mb-8 font-light">
          {t.onboardingIntro}
        </p>

        {error && (
          <div className="bg-rose-500/5 border border-rose-500/25 rounded-2xl p-4 text-xs text-rose-300 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-5" id="account-setup-form">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-name">
              {t.fullName} *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 pointer-events-none">
                <User className="w-4 h-4" />
              </span>
              <input
                id="field-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João Silva da Aliança"
                className="block w-full rounded-2xl bg-black/40 border border-white/10 pl-11 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all font-light"
                autoComplete="name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-email">
              {t.email} *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 pointer-events-none">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="field-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ex: joao@gmail.com"
                className="block w-full rounded-2xl bg-black/40 border border-white/10 pl-11 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all font-light"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone (Optional) */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-phone">
                {t.phone}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 pointer-events-none">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  id="field-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: (11) 99999-9999"
                  className="block w-full rounded-2xl bg-black/40 border border-white/10 pl-11 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all font-light"
                />
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-age">
                {t.age} *
              </label>
              <input
                id="field-age"
                type="number"
                required
                min="5"
                max="120"
                value={age === '' ? '' : age}
                onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Ex: 30"
                className="block w-full rounded-2xl bg-black/40 border border-white/10 px-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all font-light"
              />
            </div>
          </div>

          {/* Church / Congregation */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-church">
              {t.churchUnit} *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 pointer-events-none">
                <Home className="w-4 h-4" />
              </span>
              <input
                id="field-church"
                type="text"
                required
                value={church}
                onChange={(e) => setChurch(e.target.value)}
                placeholder="Ex: Igreja Metodista Central"
                className="block w-full rounded-2xl bg-black/40 border border-white/10 pl-11 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all font-light"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2" htmlFor="field-gender">
              {t.gender}
            </label>
            <select
              id="field-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="block w-full rounded-2xl bg-black/45 border border-white/10 px-4 py-3.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all"
            >
              <option value="" className="bg-[#050B18]">{t.selectGender}</option>
              <option value="male" className="bg-[#050B18]">{t.male}</option>
              <option value="female" className="bg-[#050B18]">{t.female}</option>
              <option value="other" className="bg-[#050B18]">{t.other}</option>
            </select>
          </div>

          {/* Action button */}
          <button
            type="submit"
            id="btn-onboarding-submit"
            className="w-full mt-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-[#050B18] text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_4px_25px_rgba(245,158,11,0.25)] flex items-center justify-center gap-2.5 cursor-pointer font-sans"
          >
            <CheckCircle2 className="w-4 h-4 text-[#050B18]" />
            {t.startAssessment}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8" id="or-separator">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase font-mono tracking-widest text-[#64748B]">
            <span className="px-4 bg-[#091124]/0">ou</span>
          </div>
        </div>

        {/* Quick enter as guest button */}
        <button
          type="button"
          id="btn-guest-mode"
          onClick={onEnterAsGuest}
          className="w-full py-4.5 rounded-full border border-white/10 hover:border-amber-400/35 hover:bg-white/5 text-slate-350 hover:text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          {t.guestMode}
        </button>
      </div>
    </div>
  );
}
