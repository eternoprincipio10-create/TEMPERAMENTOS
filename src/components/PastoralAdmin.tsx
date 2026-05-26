import React, { useEffect, useState } from 'react';
import { ChurchMember, Language, TemperamentType } from '../types';
import { TRANSLATIONS, TEMPERAMENT_DETAILS, MINISTRIES } from '../data';
import { 
  Users, Search, Filter, ShieldAlert, CheckCircle, 
  User, Mail, ArrowRight, Activity, Award, AwardIcon,
  HelpCircle, UserCheck, Combine, AlertCircle
} from 'lucide-react';

interface PastoralAdminProps {
  currentLang: Language;
}

export default function PastoralAdmin({ currentLang }: PastoralAdminProps) {
  const t = TRANSLATIONS[currentLang];

  const [members, setMembers] = useState<ChurchMember[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [tempFilter, setTempFilter] = useState<string>('all');
  const [ministryFilter, setMinistryFilter] = useState<string>('all');
  const [minEmpathy, setMinEmpathy] = useState<number>(0);
  const [minLeadership, setMinLeadership] = useState<number>(0);

  // Team building simulator states
  const [targetMinistry, setTargetMinistry] = useState<string>('evangelismo');
  const [simulatedLeader, setSimulatedLeader] = useState<ChurchMember | null>(null);
  const [simulatedHelpers, setSimulatedHelpers] = useState<ChurchMember[]>([]);
  const [stimulationRun, setSimulationRun] = useState(false);

  // Fetch registered members from in-memory backend
  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch('/api/members');
        const data = await res.json();
        if (Array.isArray(data)) {
          setMembers(data);
        }
      } catch (err) {
        console.error('Failed to load church members directory:', err);
      }
    }
    fetchMembers();
  }, []);

  // Filter members based on criteria
  const filteredMembers = members.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.church.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTemp = tempFilter === 'all' || m.primary === tempFilter || m.secondary === tempFilter;
    const matchesMinistry = ministryFilter === 'all' || m.recommendedMinistries.includes(ministryFilter);
    const matchesEmpathy = m.empathy >= minEmpathy;
    const matchesLeadership = m.leadership >= minLeadership;

    return matchesSearch && matchesTemp && matchesMinistry && matchesEmpathy && matchesLeadership;
  });

  // Balanced team composition simulator algorithm
  const handleSimulateTeam = () => {
    if (members.length === 0) return;
    setSimulationRun(true);

    const minDetails = MINISTRIES[targetMinistry];
    const targetTemps = minDetails ? minDetails.compatibleTemperaments : [];

    // Prioritize leaders using compound score constraints
    const candidates = [...members].sort((a, b) => b.leadership - a.leadership);
    
    // Find absolute best Leader candidate compatible with the target ministry
    let leader: ChurchMember | null = candidates.find((c) => targetTemps.includes(c.primary)) || null;
    
    // If no exact match, fallback to the highest general leadership factor
    if (!leader && candidates.length > 0) {
      leader = candidates[0];
    }

    // Secondary collaborators need complementary profiles with high empathy
    const helpersCandidates = members.filter((m) => m.id !== (leader?.id || ''));
    
    // Sort helpers by empathy & complementary element matches (e.g. phlegmatic/melancholic supports sanguine)
    const sortedHelpers = helpersCandidates.sort((a, b) => b.empathy - a.empathy);
    
    // Select top 2 helpers
    const selectedHelpers = sortedHelpers.slice(0, 2);

    setSimulatedLeader(leader);
    setSimulatedHelpers(selectedHelpers);
  };

  // Tabulate counts for aggregate graphics
  const totalCount = members.length;
  const countByPrimary: Record<TemperamentType, number> = {
    sanguine: 0,
    choleric: 0,
    melancholic: 0,
    phlegmatic: 0
  };

  members.forEach((m) => {
    if (m.primary in countByPrimary) {
      countByPrimary[m.primary] += 1;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10" id="pastoral-admin-root">
      
      {/* Header title */}
      <div id="admin-intro" className="text-center space-y-3">
        <h2 className="text-3xl font-display font-extrabold text-white tracking-widest uppercase">
          {t.adminTitle}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          {t.adminSubtitle}
        </p>
      </div>

      {/* Aggregate Distributions Graphics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" id="aggregate-boxes">
        {(['sanguine', 'choleric', 'melancholic', 'phlegmatic'] as TemperamentType[]).map((temp) => {
          const detail = TEMPERAMENT_DETAILS[temp];
          const count = countByPrimary[temp] || 0;
          const ratio = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
          
          return (
            <div 
              key={temp}
              className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-md"
              id={`aggregate-temp-${temp}`}
            >
              <div>
                <span className="text-3xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">{detail.elementSymbol}</span>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mt-2 font-bold">
                  {detail.name[currentLang]}
                </p>
                <p className="text-xl font-black text-white font-mono mt-0.5">
                  {count} <span className="text-xs font-light text-amber-400">servos</span>
                </p>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="text-base font-black text-amber-400 font-mono tracking-tighter">
                  {ratio}%
                </span>
                
                {/* Micro visual indicator fill */}
                <div className="w-16 h-1.5 bg-black/40 rounded-full overflow-hidden mt-1.5 p-[1px] border border-white/5">
                  <div className={`h-full bg-gradient-to-r ${detail.elementColor} rounded-full`} style={{ width: `${ratio}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grid of Search filters and Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COMPONENT: Team Builder Helper simulator */}
        <div className="bg-[#050B18]/45 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden" id="team-builder-simulator">
          <div className="absolute top-[-2px] left-[30px] w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-450 to-transparent" />
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-450 font-mono flex items-center gap-2 border-b border-white/10 pb-3">
              <Combine className="w-4.5 h-4.5 text-amber-455" />
              {t.findLeaders}
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed font-light">
              O administrador cruza os índices individuais de temperament e perfis psicológicos para destacar a combinação perfeita entre direção estratégica, comando operativo e suporte de bastidores.
            </p>

            {/* Selector targets */}
            <div>
              <label className="block text-xs font-bold text-slate-350 tracking-wide mb-2 uppercase font-mono text-[9px]" htmlFor="select-ministry">
                {t.selectMinistryTarget}
              </label>
              <select
                id="select-ministry"
                value={targetMinistry}
                onChange={(e) => setTargetMinistry(e.target.value)}
                className="block w-full rounded-2xl bg-black/50 border border-white/10 px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-450/60 transition-colors select-none"
              >
                {Object.values(MINISTRIES).map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#050B18]">
                    {m.name[currentLang]}
                  </option>
                ))}
              </select>
            </div>

            <button
              id="btn-simulate-now"
              onClick={handleSimulateTeam}
              className="w-full py-3 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-[#050B18] text-xs font-bold rounded-full cursor-pointer hover:brightness-110 active:scale-[0.99] transition-all uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(245,158,11,0.15)]"
            >
              Confirmar Simulação
            </button>
          </div>

          {/* Results simulations layout */}
          {stimulationRun && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4" id="simulation-results">
              {simulatedLeader ? (
                <>
                  {/* Recommended leader box */}
                  <div className="bg-amber-500/5 p-4 rounded-2xl border border-amber-500/15 shadow-sm">
                    <span className="text-[9px] font-mono uppercase font-black text-amber-450 block tracking-widest mb-1.5">
                      👑 LÍDER RECOMENDADO DA EQUIPE
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide">{simulatedLeader.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 font-light">
                      Fórmula: <span className="text-slate-200 font-semibold">{TEMPERAMENT_DETAILS[simulatedLeader.primary].name[currentLang]}</span> • Fator Liderança: <span className="text-amber-400 font-mono font-bold">{simulatedLeader.leadership}/10</span>
                    </p>
                  </div>

                  {/* Helpers profiles lists */}
                  <div className="bg-blue-500/5 p-4 rounded-2xl border border-blue-550/15 shadow-sm">
                    <span className="text-[9px] font-mono uppercase font-black text-blue-400 block tracking-widest mb-1.5">
                      🤝 COLABORADORES COMPLEMENTARES
                    </span>
                    <div className="space-y-3.5">
                      {simulatedHelpers.map((h) => (
                        <div key={h.id} className="border-b border-white/5 last:border-0 pb-2 last:pb-0">
                          <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wide">{h.name}</h5>
                          <p className="text-[10px] text-slate-400 mt-0.5 font-light">
                            Elemento: <span className="text-slate-200">{TEMPERAMENT_DETAILS[h.primary].name[currentLang]}</span> • Empatia: <span className="text-emerald-400 font-mono font-bold">{h.empathy}/10</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-2.5 text-xs text-[#9ca3af] p-3 rounded-xl bg-white/[0.02]">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="font-light">Registre alguns membros para simular equipes de alto nível.</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Search Filters table & database results list */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Advanced Search box filter fields */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-lg" id="filters-panel">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8] font-mono flex items-center gap-2 pb-2 border-b border-white/5">
              <Filter className="w-4 h-4 text-slate-400" />
              Filtros Avançados de Busca
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name search field */}
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest text-[#94A3B8] mb-2 font-mono" htmlFor="input-search">
                  Nome do Membro
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    id="input-search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="block w-full rounded-2xl bg-black/40 border border-white/10 pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-450/60"
                  />
                </div>
              </div>

              {/* Temperament filter */}
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest text-[#94A3B8] mb-2 font-mono" htmlFor="select-temp">
                  Por Temperamento
                </label>
                <select
                  id="select-temp"
                  value={tempFilter}
                  onChange={(e) => setTempFilter(e.target.value)}
                  className="block w-full rounded-2xl bg-black/40 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-455/65"
                >
                  <option value="all" className="bg-[#050B18]">{t.allTemperaments}</option>
                  <option value="sanguine" className="bg-[#050B18]">Sanguíneo</option>
                  <option value="choleric" className="bg-[#050B18]">Colérico</option>
                  <option value="melancholic" className="bg-[#050B18]">Melanchólico</option>
                  <option value="phlegmatic" className="bg-[#050B18]">Fleumático</option>
                </select>
              </div>
            </div>

            {/* Sliders constraints */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
              <div>
                <span className="text-[9px] font-bold text-slate-400 block pb-2">mínimo empatia ({minEmpathy})</span>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={minEmpathy}
                  onChange={(e) => setMinEmpathy(Number(e.target.value))}
                  className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <span className="text-[9px] font-bold text-slate-400 block pb-2">mínimo liderança ({minLeadership})</span>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={minLeadership}
                  onChange={(e) => setMinLeadership(Number(e.target.value))}
                  className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Compatible Ministry filter */}
              <div>
                <span className="text-[9px] font-bold text-slate-400 block pb-2">Ministério Recomendado</span>
                <select
                  id="select-rec-min"
                  value={ministryFilter}
                  onChange={(e) => setMinistryFilter(e.target.value)}
                  className="block w-full rounded-2xl bg-black/40 border border-white/10 px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-450/60"
                >
                  <option value="all" className="bg-[#050B18]">Todos os ministérios</option>
                  {Object.values(MINISTRIES).map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#050B18]">
                      {m.name[currentLang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Members Register Lists */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl" id="member-table-panel">
            <div className="p-5 bg-white/[0.01] border-b border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
                {t.memberTable}
              </span>
              <span className="px-3.5 py-1 rounded-full text-[9px] font-mono bg-amber-500/15 text-amber-300 font-bold border border-amber-500/25 uppercase tracking-wider">
                {filteredMembers.length} servo(s)
              </span>
            </div>

            {filteredMembers.length > 0 ? (
              <div className="divide-y divide-white/[0.06]" id="members-rows">
                {filteredMembers.map((m) => {
                  const priDetail = TEMPERAMENT_DETAILS[m.primary];
                  const secDetail = TEMPERAMENT_DETAILS[m.secondary];

                  return (
                    <div 
                      key={m.id}
                      id={`member-row-${m.id}`}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:bg-white/[0.03] transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-3">
                          <span className="w-7 h-7 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-[11px] shrink-0 font-bold text-amber-300">
                            {m.name.split(' ')[0][0]}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase font-sans">
                            {m.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-slate-400 font-light">
                          {m.church} • {m.age} {t.age.toLowerCase()}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono">
                          {m.email}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Primary Element Badge */}
                        <div className="bg-black/40 px-3 py-1.5 rounded-xl border border-white/5 text-center shrink-0 min-w-[95px]">
                          <p className="text-[8px] text-slate-500 font-mono uppercase tracking-wider mb-0.5">Primário</p>
                          <span className="text-[10px] font-bold text-white uppercase">
                            {priDetail.elementSymbol} {priDetail.name[currentLang]}
                          </span>
                        </div>

                        {/* Secondary Element Badge */}
                        <div className="bg-black/40 px-3 py-1.5 rounded-xl border border-white/10 text-center shrink-0 min-w-[95px]">
                          <p className="text-[8px] text-slate-500 font-mono uppercase tracking-wider mb-0.5">Secundário</p>
                          <span className="text-[10px] font-extrabold text-amber-400 uppercase">
                            {secDetail.elementSymbol} {secDetail.name[currentLang]}
                          </span>
                        </div>
                      </div>

                      {/* Performance radar scales micro displays */}
                      <div className="flex gap-4 items-center font-mono text-[9px] shrink-0 tracking-wider">
                        <div>
                          <p className="text-slate-500 uppercase">{t.empathy}</p>
                          <p className="text-xs font-black text-rose-300 font-mono">{m.empathy}/10</p>
                        </div>
                        <div>
                          <p className="text-slate-500 uppercase">{t.leadership}</p>
                          <p className="text-xs font-black text-amber-400 font-mono">{m.leadership}/10</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-12 text-center text-xs text-slate-500 space-y-3">
                <ShieldAlert className="w-10 h-10 text-amber-300/40 mx-auto animate-pulse" />
                <p className="font-light">{t.noMembersFound}</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
