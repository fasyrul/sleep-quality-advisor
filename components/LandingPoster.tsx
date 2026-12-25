
import React from 'react';

interface LandingPosterProps {
  onStart: () => void;
}

const LandingPoster: React.FC<LandingPosterProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#050112] text-white p-6 md:p-12 overflow-y-auto custom-scrollbar font-sans relative">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none -z-10"></div>
      
      <div className="max-w-6xl mx-auto space-y-16 py-10">
        
        {/* Main Header */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-10 duration-700">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            Interactive Project Poster
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-indigo-400/50">
            Expert Sleep Analysis
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
            Bridging the gap between human intuition and digital precision using Mamdani-style fuzzy inference logic.
          </p>
        </div>

        {/* 1. Target Audience & Problem/Value */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Target Audience */}
          <div className="glass-card rounded-[40px] p-10 border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30"></div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl">🎯</span>
              <h2 className="text-3xl font-bold tracking-tight">Target Audience</h2>
            </div>
            <div className="space-y-6">
              <p className="text-slate-400 text-lg font-medium leading-relaxed italic">
                "Who exactly is your customer? Define the User Persona."
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 text-indigo-400 font-bold">1</div>
                  <div>
                    <span className="text-indigo-200 font-black block text-sm">Demographics</span>
                    <span className="text-slate-400 text-sm">Age 18-45, Students, Tech Professionals, and Chronic Screen-users.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 text-indigo-400 font-bold">2</div>
                  <div>
                    <span className="text-indigo-200 font-black block text-sm">Pain Points</span>
                    <span className="text-slate-400 text-sm">Difficulty quantifying "tiredness," blue light exposure, and high cortisol levels.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 text-indigo-400 font-bold">3</div>
                  <div>
                    <span className="text-indigo-200 font-black block text-sm">Primary Goal</span>
                    <span className="text-slate-400 text-sm">Translate vague habits into a concrete actionable Sleep Quality score.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Problem Solved & Value */}
          <div className="glass-card rounded-[40px] p-10 border-white/5 relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl">🧠</span>
              <h2 className="text-3xl font-bold tracking-tight">Fuzzy Logic Value</h2>
            </div>
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/10">
                <h4 className="text-indigo-300 font-black uppercase text-[10px] tracking-widest mb-2">The Problem</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Traditional binary logic can't handle statements like "I slept okay" or "I feel slightly stressed." These variables are linguistically vague.
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10">
                <h4 className="text-emerald-400 font-black uppercase text-[10px] tracking-widest mb-2">The Value / Solution</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Fuzzy Inference Systems model human expert knowledge. By using overlap membership functions, we provide nuanced, continuous scoring instead of rigid "Yes/No" categorizations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Revenue Models */}
        <div className="glass-card rounded-[40px] p-10 border-white/5 text-center">
          <div className="flex flex-col items-center gap-4 mb-10">
            <span className="text-4xl">💰</span>
            <h2 className="text-3xl font-bold tracking-tight">Revenue & Usage Models</h2>
            <p className="text-slate-400 text-sm">How will this project make money as a real product?</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevenueItem title="SaaS" sub="Monthly Fee" desc="Subscription access to detailed long-term sleep trends and data syncing." />
            <RevenueItem title="License" sub="One-time Buy" desc="Enterprise licensing for corporate wellness programs and health clinics." />
            <RevenueItem title="Freemium" sub="Free + Pro" desc="Free basic analysis with paid AI-coaching and specialized rescue plans." />
          </div>
        </div>

        {/* 3. Brief SWOT Analysis */}
        <div className="space-y-8">
           <h2 className="text-4xl font-black text-center tracking-tight">Fuzzy SWOT Analysis</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SWOTItem label="Strengths" color="border-emerald-500/40" text="Nuanced decision-making logic mimics human reasoning." textColor="text-emerald-400" />
            <SWOTItem label="Weaknesses" color="border-rose-500/40" text="Requires deep domain expertise to tune logic rules." textColor="text-rose-400" />
            <SWOTItem label="Opportunities" color="border-sky-500/40" text="Emerging AI-wellness markets & IoT integration." textColor="text-sky-400" />
            <SWOTItem label="Threats" color="border-amber-500/40" text="Competitors using deep learning (LLMs) exclusively." textColor="text-amber-400" />
          </div>
        </div>

        {/* 4. The Growth Roadmap */}
        <div className="glass-card rounded-[40px] p-12 border-white/5 text-center">
          <h2 className="text-4xl font-black mb-16 tracking-tight">The Growth Roadmap</h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative px-4">
            <RoadmapStep number="1" title="MVP Phase" subtitle="STUDENT CASE STUDY" />
            <div className="hidden md:block text-slate-800 text-4xl animate-pulse">→</div>
            <RoadmapStep number="2" title="Beta Phase" subtitle="CLINICAL USER TESTING" />
            <div className="hidden md:block text-slate-800 text-4xl animate-pulse">→</div>
            <RoadmapStep number="3" title="Commercial" subtitle="GLOBAL APP LAUNCH" />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-10">
          <button 
            onClick={onStart}
            className="group relative px-16 py-6 bg-indigo-600 text-white rounded-3xl font-black text-2xl shadow-[0_20px_40px_-15px_rgba(79,70,229,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            Launch Logic Engine
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          <p className="mt-8 text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Initialize expert system and proceed to dashboard</p>
        </div>

        <div className="py-12 text-center text-slate-700 text-[9px] font-bold tracking-[0.3em] border-t border-white/5">
          FUZZY EXPERT SYSTEM v2.0 • BUILT WITH GEMINI & REACT
        </div>
      </div>
    </div>
  );
};

const RevenueItem = ({ title, sub, desc }: any) => (
  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-500 cursor-default group">
    <h4 className="text-2xl font-black mb-1 group-hover:text-indigo-400 transition-colors">{title}</h4>
    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-6">{sub}</p>
    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const SWOTItem = ({ label, color, text, textColor }: any) => (
  <div className={`bg-white/5 border ${color} rounded-[32px] p-8 flex flex-col items-center gap-4 hover:scale-[1.02] transition-transform duration-500 shadow-xl`}>
    <h4 className={`text-2xl font-black ${textColor}`}>{label}</h4>
    <p className="text-sm text-slate-400 text-center leading-relaxed font-medium">{text}</p>
  </div>
);

const RoadmapStep = ({ number, title, subtitle }: any) => (
  <div className="flex flex-col items-center gap-6 group z-10">
    <div className="w-24 h-24 rounded-[32px] bg-white/5 border border-white/10 flex items-center justify-center text-4xl font-black text-white/40 group-hover:text-white group-hover:bg-indigo-600 group-hover:border-indigo-400 transition-all duration-500 shadow-2xl relative">
      <div className="absolute -inset-1 bg-indigo-500 blur-xl opacity-0 group-hover:opacity-20 transition-opacity rounded-[32px]"></div>
      {number}
    </div>
    <div className="text-center">
      <h4 className="text-xl font-bold mb-1 tracking-tight">{title}</h4>
      <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

export default LandingPoster;
