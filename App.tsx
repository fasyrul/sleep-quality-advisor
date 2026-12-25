
import React, { useState, useEffect, useCallback } from 'react';
import FuzzyGauge from './components/FuzzyGauge';
import ChatBot from './components/ChatBot';
import InferenceGraph from './components/InferenceGraph';
import RuleList, { getRuleConsequent } from './components/RuleList';
import BusinessStrategy from './components/BusinessStrategy';
import { SleepData, AnalysisResult, SleepQuality } from './types';
import { getSpecificRecommendation, getRescuePlan } from './services/geminiService';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  
  // Inputs
  const [sleepHours, setSleepHours] = useState(7.5);
  const [screenTime, setScreenTime] = useState(1.5);
  const [stressLevel, setStressLevel] = useState(4);

  // Derived State
  const [analysis, setAnalysis] = useState<AnalysisResult>({
    score: 0,
    quality: 'OKAY',
    recommendation: ''
  });

  const [aiRecommendation, setAiRecommendation] = useState<string>("");
  const [rescuePlan, setRescuePlan] = useState<string | null>(null);
  const [loadingRescue, setLoadingRescue] = useState(false);
  const [showChat, setShowChat] = useState(false);

  // FUZZY INFERENCE ENGINE
  const calculateSleepQuality = useCallback(() => {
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

    const sShort = getMembership(sleepHours, 'left', [4, 6]);
    const sOpt = getMembership(sleepHours, 'mid', [5, 7, 8.5, 9.5]);
    const sLong = getMembership(sleepHours, 'right', [8.5, 10]);

    const scSafe = getMembership(screenTime, 'left', [1, 2.5]);
    const scMod = getMembership(screenTime, 'mid', [1, 2, 2, 3]);
    const scHarm = getMembership(screenTime, 'right', [2, 3.5]);

    const stLow = getMembership(stressLevel, 'left', [2, 5]);
    const stMed = getMembership(stressLevel, 'mid', [2, 5, 5, 8]);
    const stHigh = getMembership(stressLevel, 'right', [5, 8]);

    const sleepSets = [{ l: 'SHORT', v: sShort }, { l: 'OPTIMAL', v: sOpt }, { l: 'LONG', v: sLong }];
    const screenSets = [{ l: 'SAFE', v: scSafe }, { l: 'MODERATE', v: scMod }, { l: 'HARMFUL', v: scHarm }];
    const stressSets = [{ l: 'LOW', v: stLow }, { l: 'MED', v: stMed }, { l: 'HIGH', v: stHigh }];

    let poorStr = 0, okayStr = 0, goodStr = 0;

    sleepSets.forEach(sl => {
      screenSets.forEach(sc => {
        stressSets.forEach(st => {
          const strength = Math.min(sl.v, sc.v, st.v); 
          const consequent = getRuleConsequent(sl.l, sc.l, st.l);
          if (consequent === 'POOR') poorStr = Math.max(poorStr, strength);
          if (consequent === 'OKAY') okayStr = Math.max(okayStr, strength);
          if (consequent === 'GOOD') goodStr = Math.max(goodStr, strength);
        });
      });
    });

    const numerator = (poorStr * 30) + (okayStr * 65) + (goodStr * 85);
    const denominator = poorStr + okayStr + goodStr;
    let score = denominator === 0 ? 50 : numerator / denominator;
    score = Math.round(score);

    let quality: SleepQuality = 'OKAY';
    if (score >= 75) quality = 'GOOD';
    else if (score < 45) quality = 'POOR';

    let rec = "Your sleep habits are stable. Minor tweaks could help.";
    if (quality === 'GOOD') rec = "Excellent balance! Keep maintaining this routine.";
    if (quality === 'POOR') rec = "Critical sleep factors are being ignored. Urgent adjustments needed.";

    setAnalysis({ score, quality, recommendation: rec });
  }, [sleepHours, screenTime, stressLevel]);

  useEffect(() => {
    calculateSleepQuality();
    setRescuePlan(null); 
  }, [calculateSleepQuality]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (started) {
        getSpecificRecommendation(
          { hoursSlept: sleepHours, screenTime, stressLevel },
          analysis.score,
          analysis.quality
        ).then(setAiRecommendation);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [started, sleepHours, screenTime, stressLevel, analysis.score, analysis.quality]);

  const handleGenerateRescuePlan = async () => {
    setLoadingRescue(true);
    const plan = await getRescuePlan({ hoursSlept: sleepHours, screenTime, stressLevel });
    setRescuePlan(plan);
    setLoadingRescue(false);
  };

  const auraColor = analysis.quality === 'GOOD' ? 'from-emerald-900/40' : analysis.quality === 'OKAY' ? 'from-amber-900/30' : 'from-rose-900/40';

  if (!started) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 relative overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_70%)]"></div>
        <div className="animate-float mb-8 text-9xl drop-shadow-[0_0_50px_rgba(255,255,255,0.15)]">🌙</div>
        <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 mb-6 text-center tracking-tighter">
          Sleep Quality Advisor
        </h1>
        <p className="text-slate-400 text-center max-w-lg mb-12 text-xl font-medium leading-relaxed">
          The definitive Mamdani-style expert system for sleep hygiene optimization.
        </p>
        <button 
          onClick={() => setStarted(true)}
          className="group relative px-12 py-6 bg-white text-night-950 rounded-2xl font-extrabold text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
        >
          Initialize Logic Engine
          <div className="absolute -inset-1 bg-white blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-2xl -z-10"></div>
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#020617] text-white flex flex-col md:flex-row overflow-hidden relative font-sans">
      {/* Background Aura */}
      <div className={`absolute top-0 right-0 w-[80%] h-full bg-gradient-to-bl ${auraColor} to-transparent pointer-events-none transition-all duration-1000 ease-in-out -z-10 opacity-60`}></div>
      <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] bg-indigo-900/10 blur-[120px] rounded-full -z-10 animate-pulse-slow"></div>

      {/* Sidebar Inputs */}
      <aside className="w-full md:w-[400px] flex-shrink-0 flex flex-col border-r border-white/5 bg-slate-900/40 backdrop-blur-3xl z-30 shadow-2xl">
        <div className="p-8 pb-4">
          <button onClick={() => setStarted(false)} className="text-slate-500 hover:text-white flex items-center gap-2 mb-10 text-[10px] font-black uppercase tracking-[0.3em] transition-all">
            <span className="text-lg">←</span> Back Home
          </button>
          <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Antecedents</h2>
          <p className="text-slate-500 text-sm font-medium">Define your crisp input variables.</p>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-12 custom-scrollbar">
          <InputGroup label="Sleep Duration" value={`${sleepHours}h`} min={0} max={12} step={0.5} val={sleepHours} setter={setSleepHours} icon="🛏️" />
          <InputGroup label="Screen Time" value={`${screenTime}h`} min={0} max={6} step={0.5} val={screenTime} setter={setScreenTime} icon="📱" />
          <InputGroup label="Stress Level" value={`${stressLevel}/10`} min={0} max={10} step={1} val={stressLevel} setter={setStressLevel} icon="⚡" />
        </div>

        <div className="p-8 py-10 border-t border-white/5 bg-slate-950/20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Logic Engine</span>
            <span className="text-xs font-bold text-indigo-400">SYNCED & READY</span>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 relative overflow-y-auto custom-scrollbar scroll-smooth">
        <div className="max-w-6xl mx-auto p-6 md:p-12 space-y-8 relative z-10">
          
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
            <div>
              <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">Mamdani Dashboard</h1>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-[9px] font-black text-indigo-400 uppercase tracking-widest">v2.0 Logic Verified</span>
                <span className="text-slate-500 text-xs font-medium">Expert System Sync: 100%</span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-900/50 p-2 pr-4 rounded-2xl border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                 <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Inference State</p>
                <p className="text-xs font-bold text-green-400 uppercase">Engine Synced</p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Analysis Card */}
            <div className="lg:col-span-8 glass-card rounded-[40px] p-10 flex flex-col md:flex-row items-center gap-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-white/10 relative group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/5 blur-[80px] rounded-full group-hover:bg-indigo-500/10 transition-all duration-700"></div>
              <FuzzyGauge score={analysis.score} quality={analysis.quality} />
              <div className="flex-1 text-center md:text-left z-10">
                 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-indigo-300 mb-6">Defuzzified Conclusion</div>
                 <div className="flex items-baseline justify-center md:justify-start gap-4 mb-2">
                    <span className="text-8xl font-black text-white tracking-tighter">{analysis.score}</span>
                    <span className="text-2xl font-bold text-slate-600">/100</span>
                 </div>
                 <h3 className={`text-4xl font-black mb-4 tracking-tight ${analysis.quality === 'GOOD' ? 'text-emerald-400' : analysis.quality === 'OKAY' ? 'text-amber-400' : 'text-rose-500'}`}>
                    {analysis.quality}
                 </h3>
                 <p className="text-slate-400 text-lg leading-relaxed font-medium max-w-sm">{analysis.recommendation}</p>
              </div>
            </div>

            {/* AI Insights Sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              {!rescuePlan ? (
                <div className="flex-1 glass-card border-indigo-500/20 rounded-[32px] p-8 flex flex-col shadow-xl">
                   <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> Smart Insight
                   </h4>
                   <p className="text-lg text-indigo-100/90 font-medium leading-relaxed italic">{aiRecommendation ? `"${aiRecommendation}"` : "Consulting knowledge base..."}</p>
                </div>
              ) : (
                <div className="flex-1 glass-card border-rose-500/30 rounded-[32px] p-8 relative animate-in zoom-in-95 duration-500 shadow-xl bg-rose-500/5">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="font-black text-rose-400 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span> Urgent Rescue
                      </h4>
                      <button onClick={() => setRescuePlan(null)} className="text-rose-400/30 hover:text-rose-400 transition-colors">✕</button>
                    </div>
                    <div className="text-sm text-rose-100/90 space-y-3 whitespace-pre-line leading-relaxed font-semibold">{rescuePlan}</div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                 <ActionBtn onClick={handleGenerateRescuePlan} disabled={loadingRescue} color="rose" icon="🚑" label="Rescue" />
                 <ActionBtn onClick={() => setShowChat(true)} color="indigo" icon="💬" label="Coach" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
             <InferenceGraph sleepHours={sleepHours} screenTime={screenTime} stressLevel={stressLevel} score={analysis.score} />
             <RuleList sleepHours={sleepHours} screenTime={screenTime} stressLevel={stressLevel} />
          </div>

          {/* New Strategy Section */}
          <BusinessStrategy />
        </div>
      </main>

      {/* Modals */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-night-950/80 backdrop-blur-md p-4 md:items-end md:justify-end md:p-10">
           <div className="relative animate-in slide-in-from-bottom-20 duration-500 w-full max-w-md shadow-3xl">
               <button onClick={() => setShowChat(false)} className="absolute -top-4 -right-2 bg-slate-800 text-slate-400 hover:text-white rounded-full w-10 h-10 flex items-center justify-center shadow-2xl border border-white/10 z-10 transition-all hover:rotate-90">✕</button>
               <ChatBot sleepData={{ hoursSlept: sleepHours, screenTime, stressLevel }} analysis={analysis} />
           </div>
        </div>
      )}
    </div>
  );
};

// Helper Components
const InputGroup = ({ label, value, min, max, step, val, setter, icon }: any) => (
  <div className="group">
    <div className="flex justify-between items-center mb-5">
      <label className="flex items-center gap-4 text-[10px] font-black text-indigo-300 uppercase tracking-widest group-hover:text-white transition-colors">
        <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-xl shadow-inner border border-white/5">{icon}</div>
        {label}
      </label>
      <div className="font-mono text-xl text-white bg-white/5 px-4 py-1.5 rounded-xl border border-white/10 min-w-[4rem] text-center shadow-xl group-hover:border-indigo-500/50 transition-all">{value}</div>
    </div>
    <input 
      type="range" 
      min={min} max={max} step={step} 
      value={val} 
      onChange={(e) => setter(parseFloat(e.target.value))} 
      className="w-full h-2 bg-slate-800 rounded-full appearance-none cursor-pointer" 
    />
  </div>
);

const ActionBtn = ({ onClick, disabled, color, icon, label }: any) => {
  const baseStyles = "p-5 rounded-3xl font-black text-[10px] uppercase tracking-widest transition-all flex flex-col items-center justify-center gap-3 border shadow-lg hover:scale-[1.02] active:scale-95";
  const colors: any = {
    rose: "bg-rose-600/10 border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white",
    indigo: "bg-indigo-600/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${colors[color]} disabled:opacity-50`}>
      <span className="text-3xl filter drop-shadow-md">{icon}</span>
      <span>{label}</span>
    </button>
  );
};

export default App;
