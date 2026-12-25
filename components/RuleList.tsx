import React, { useMemo } from 'react';
import { SleepQuality } from '../types';

interface RuleListProps {
  sleepHours: number;
  screenTime: number;
  stressLevel: number;
}

interface InferenceRule {
  id: number;
  sleep: 'SHORT' | 'OPTIMAL' | 'LONG';
  screen: 'SAFE' | 'MODERATE' | 'HARMFUL';
  stress: 'LOW' | 'MED' | 'HIGH';
  consequent: SleepQuality;
  strength: number;
}

export const getRuleConsequent = (sleep: string, screen: string, stress: string): SleepQuality => {
  if (sleep === 'SHORT') return 'POOR'; 
  if (sleep === 'OPTIMAL') {
    if (screen === 'SAFE') {
      if (stress === 'HIGH') return 'OKAY';
      return 'GOOD';
    }
    if (screen === 'MODERATE') {
      if (stress === 'LOW') return 'GOOD';
      if (stress === 'MED') return 'OKAY';
      return 'POOR';
    }
    if (screen === 'HARMFUL') {
      if (stress === 'LOW') return 'OKAY';
      return 'POOR';
    }
  }
  if (sleep === 'LONG') {
    if (stress === 'HIGH' || screen === 'HARMFUL') return 'POOR';
    return 'OKAY';
  }
  return 'OKAY';
};

const RuleList: React.FC<RuleListProps> = ({ sleepHours, screenTime, stressLevel }) => {
  const getMembership = (v: number, type: 'left' | 'right' | 'mid', params: number[]) => {
    if (type === 'left') {
      const [peakEnd, zeroEnd] = params;
      if (v <= peakEnd) return 1;
      if (v >= zeroEnd) return 0;
      return (zeroEnd - v) / (zeroEnd - peakEnd);
    }
    if (type === 'right') {
      const [zeroStart, peakStart] = params;
      if (v >= peakStart) return 1;
      if (v <= zeroStart) return 0;
      return (v - zeroStart) / (peakStart - zeroStart);
    }
    const [zStart, pStart, pEnd, zEnd] = params;
    if (v <= zStart || v >= zEnd) return 0;
    if (v >= pStart && v <= pEnd) return 1;
    if (v < pStart) return (v - zStart) / (pStart - zStart);
    return (zEnd - v) / (zEnd - pEnd);
  };

  const rules = useMemo(() => {
    const sS = getMembership(sleepHours, 'left', [4, 6]);
    const sO = getMembership(sleepHours, 'mid', [5, 7, 8.5, 9.5]);
    const sL = getMembership(sleepHours, 'right', [8.5, 10]);
    const scS = getMembership(screenTime, 'left', [1, 2.5]);
    const scM = getMembership(screenTime, 'mid', [1, 2, 2, 3]);
    const scH = getMembership(screenTime, 'right', [2, 3.5]);
    const stL = getMembership(stressLevel, 'left', [2, 5]);
    const stM = getMembership(stressLevel, 'mid', [2, 5, 5, 8]);
    const stH = getMembership(stressLevel, 'right', [5, 8]);

    const sleepSets = [{ l: 'SHORT', v: sS }, { l: 'OPTIMAL', v: sO }, { l: 'LONG', v: sL }];
    const screenSets = [{ l: 'SAFE', v: scS }, { l: 'MODERATE', v: scM }, { l: 'HARMFUL', v: scH }];
    const stressSets = [{ l: 'LOW', v: stL }, { l: 'MED', v: stM }, { l: 'HIGH', v: stH }];

    const result: InferenceRule[] = [];
    let id = 1;
    sleepSets.forEach(sl => {
      screenSets.forEach(sc => {
        stressSets.forEach(st => {
          result.push({
            id: id++,
            sleep: sl.l as any,
            screen: sc.l as any,
            stress: st.l as any,
            consequent: getRuleConsequent(sl.l, sc.l, st.l),
            strength: Math.min(sl.v, sc.v, st.v)
          });
        });
      });
    });
    return result;
  }, [sleepHours, screenTime, stressLevel]);

  const activeRules = rules.filter(r => r.strength > 0).sort((a, b) => b.strength - a.strength);
  const inactiveRules = rules.filter(r => r.strength === 0);

  return (
    <div className="glass-card rounded-[32px] p-10 flex flex-col h-[600px] border-white/5 shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl -z-10"></div>
      
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
             <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
             </svg>
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Inference Matrix</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">27 Linguistic Rules • Dynamic Firing</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-3">
        {activeRules.map(rule => <RuleItem key={rule.id} rule={rule} active />)}
        
        <div className="py-6 flex items-center gap-6">
           <div className="h-px flex-1 bg-white/5"></div>
           <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Latent Logic Base</span>
           <div className="h-px flex-1 bg-white/5"></div>
        </div>
        
        {inactiveRules.slice(0, 3).map(rule => <RuleItem key={rule.id} rule={rule} active={false} />)}
        <p className="text-[9px] text-slate-700 text-center uppercase font-black tracking-widest py-4">Engine auditing 27 active paths</p>
      </div>
    </div>
  );
};

const RuleItem: React.FC<{ rule: InferenceRule; active: boolean }> = ({ rule, active }) => {
  const resultColors: any = {
    GOOD: 'text-emerald-400',
    OKAY: 'text-amber-400',
    POOR: 'text-rose-500'
  };

  return (
    <div className={`p-5 rounded-2xl border transition-all duration-300 group hover:translate-x-1 ${active ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_4px_20px_rgba(99,102,241,0.1)]' : 'bg-transparent border-white/5 opacity-40 hover:opacity-70'}`}>
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-black font-mono text-slate-500 group-hover:text-indigo-400 transition-colors">RULE #{rule.id}</span>
        {active && (
          <div className="flex items-center gap-3">
            <span className="text-[9px] font-black text-indigo-300 uppercase tracking-widest">Strength:</span>
            <span className="text-xs font-black font-mono text-white bg-indigo-500/20 px-2 py-0.5 rounded border border-indigo-500/30">{rule.strength.toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className="space-y-1 text-xs font-bold leading-relaxed">
        <p className="text-slate-400">IF Sleep is <span className="text-rose-300 group-hover:text-rose-200">{rule.sleep}</span></p>
        <p className="text-slate-400 pl-4">AND Screen is <span className="text-amber-300 group-hover:text-amber-200">{rule.screen}</span></p>
        <p className="text-slate-400 pl-4">AND Stress is <span className="text-indigo-300 group-hover:text-indigo-200">{rule.stress}</span></p>
        <p className="text-white mt-2 pt-2 border-t border-white/5">THEN Quality is <span className={`font-black tracking-widest ${resultColors[rule.consequent]}`}>{rule.consequent}</span></p>
      </div>
    </div>
  );
};

export default RuleList;