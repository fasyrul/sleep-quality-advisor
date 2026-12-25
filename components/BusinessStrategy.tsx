
import React from 'react';

const BusinessStrategy: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
        {/* Target Audience Column */}
        <div className="glass-card rounded-[32px] p-8 border-white/5 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30"></div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <span className="text-xl">🎯</span>
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Target Audience</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">User Personas & Pain Points</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <h4 className="text-indigo-300 font-black uppercase text-[10px] tracking-widest mb-2">Primary Demographics</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Age 18-45: Higher education students, software engineers, shift workers, and parents balancing work-life rhythms.
              </p>
            </div>
            
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <h4 className="text-rose-400 font-black uppercase text-[10px] tracking-widest mb-2">Critical Pain Points</h4>
              <ul className="text-slate-400 text-xs space-y-2">
                <li className="flex gap-2">
                  <span className="text-rose-500">•</span>
                  Inability to quantify "subjective" tiredness accurately.
                </li>
                <li className="flex gap-2">
                  <span className="text-rose-500">•</span>
                  High blue light exposure combined with erratic stress cycles.
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
              <h4 className="text-indigo-200 font-black uppercase text-[10px] tracking-widest mb-2">The Value Prop</h4>
              <p className="text-slate-300 text-xs leading-relaxed italic">
                "Providing a scientific scalar value (0-100) for vague linguistic habits."
              </p>
            </div>
          </div>
        </div>

        {/* Revenue Model Column - UPDATED WITH ACCURATE TIERING */}
        <div className="glass-card rounded-[32px] p-8 border-white/5 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -z-10"></div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
              <span className="text-xl">💰</span>
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Revenue Models</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Tiered Monetization & Strategic Streams</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 group/item hover:border-emerald-500/30 transition-all">
              <div className="mt-1 font-mono text-emerald-400 font-black">01</div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-white font-bold text-sm group-hover/item:text-emerald-400 transition-colors">Tiered B2C SaaS</h4>
                  <span className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded uppercase">High Margin</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed mb-2">
                  <span className="text-white">• Free:</span> Basic Fuzzy scoring + Standard AI Coaching (Gemini Flash).<br/>
                  <span className="text-white">• Premium ($9.99/mo):</span> Advanced Pro-AI Coaching, 30-day logic history, and priority response latency.<br/>
                  <span className="text-white">• Elite ($19.99/mo):</span> Wearable hardware sync, voice-enabled real-time coaching, and medical data exports.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 group/item hover:border-emerald-500/30 transition-all">
              <div className="mt-1 font-mono text-emerald-400 font-black">02</div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-white font-bold text-sm group-hover/item:text-emerald-400 transition-colors">Corporate Wellness (B2B)</h4>
                  <span className="text-[9px] font-black text-sky-500 bg-sky-500/10 px-2 py-0.5 rounded uppercase">Volume Growth</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Enterprise licensing for high-performance teams. Provides employees with the Elite experience while giving HR managers an anonymized aggregate dashboard of team stress "fuzzy" trends.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 group/item hover:border-emerald-500/30 transition-all">
              <div className="mt-1 font-mono text-emerald-400 font-black">03</div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-white font-bold text-sm group-hover/item:text-emerald-400 transition-colors">Affiliate & API Marketplace</h4>
                  <span className="text-[9px] font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded uppercase">Scalable</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Commission on curated sleep-hygiene products (blue-light glasses, weighted blankets). API licensing allows other health apps to query our verified Mamdani logic engine for $0.05/call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SWOT Analysis Section */}
      <div className="glass-card rounded-[32px] p-8 border-white/5 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400/20 to-transparent"></div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-xl bg-slate-500/10 flex items-center justify-center text-slate-300 border border-white/10">
            <span className="text-xl">📊</span>
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Fuzzy SWOT Analysis</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Strategic Logic Assessment</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SWOTCard 
            title="Strengths" 
            color="text-emerald-400" 
            bgColor="bg-emerald-500/5" 
            borderColor="border-emerald-500/20"
            icon="💪"
            items={[
              "Handles linguistic uncertainty perfectly",
              "Transparent rule-based logic (XAI)",
              "Low computational overhead"
            ]}
          />
          <SWOTCard 
            title="Weaknesses" 
            color="text-rose-400" 
            bgColor="bg-rose-500/5" 
            borderColor="border-rose-500/20"
            icon="⚠️"
            items={[
              "Subjective membership tuning",
              "Rule explosion with more variables",
              "Lacks self-learning capabilities"
            ]}
          />
          <SWOTCard 
            title="Opportunities" 
            color="text-sky-400" 
            bgColor="bg-sky-500/5" 
            borderColor="border-sky-500/20"
            icon="🚀"
            items={[
              "IoT wearable sensor integration",
              "Personalized circadian rhythm modeling",
              "Global corporate wellness market"
            ]}
          />
          <SWOTCard 
            title="Threats" 
            color="text-amber-400" 
            bgColor="bg-amber-500/5" 
            borderColor="border-amber-500/20"
            icon="🛡️"
            items={[
              "Black-box Neural Network models",
              "Health data privacy regulations",
              "Established sleep-tracking giants"
            ]}
          />
        </div>
      </div>

      {/* Growth Roadmap Section */}
      <div className="glass-card rounded-[32px] p-8 border-white/5 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-transparent via-sky-500/30 to-transparent"></div>
        <div className="flex items-center gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 border border-sky-500/20">
            <span className="text-xl">🛣️</span>
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Growth Roadmap</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Project to Global Product Evolution</p>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 px-2">
          {/* Connecting Line */}
          <div className="absolute top-10 left-10 right-10 h-0.5 bg-slate-800 hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-sky-500 to-transparent w-3/4 opacity-50 animate-pulse"></div>
          </div>

          <RoadmapStep 
            step="01"
            title="Academic MVP"
            period="Present"
            status="Current"
            description="Fuzzy logic inference core with web-based interface and Gemini AI sleep coaching."
            color="text-indigo-400"
            dotColor="bg-indigo-500"
          />
          <RoadmapStep 
            step="02"
            title="Mobile Beta"
            period="Q3 2025"
            status="Planned"
            description="Native iOS/Android application with localized push notifications and stress-tracking sensor sync."
            color="text-sky-400"
            dotColor="bg-sky-500"
          />
          <RoadmapStep 
            step="03"
            title="Enterprise Pilot"
            period="Q1 2026"
            status="Upcoming"
            description="B2B wellness dashboard for HR teams to monitor aggregate employee burnout trends anonymously."
            color="text-emerald-400"
            dotColor="bg-emerald-500"
          />
          <RoadmapStep 
            step="04"
            title="Global Scale"
            period="2027+"
            status="Long-term"
            description="Full circadian rhythm ecosystem integrated with smart home lighting and healthcare providers."
            color="text-slate-400"
            dotColor="bg-slate-600"
          />
        </div>
      </div>
    </div>
  );
};

const SWOTCard = ({ title, color, bgColor, borderColor, icon, items }: { title: string, color: string, bgColor: string, borderColor: string, icon: string, items: string[] }) => (
  <div className={`p-6 rounded-2xl border ${borderColor} ${bgColor} flex flex-col group hover:scale-[1.02] transition-transform`}>
    <div className="flex items-center gap-3 mb-4">
      <span className="text-xl">{icon}</span>
      <h4 className={`text-xs font-black uppercase tracking-widest ${color}`}>{title}</h4>
    </div>
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="text-[10px] leading-relaxed text-slate-400 flex gap-2">
          <span className={`${color} opacity-60`}>•</span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const RoadmapStep = ({ step, title, period, status, description, color, dotColor }: any) => (
  <div className="flex-1 relative z-10 group min-w-[200px]">
    <div className={`flex items-center gap-3 mb-4 md:flex-col md:items-start`}>
      <div className={`w-10 h-10 rounded-full ${dotColor} flex items-center justify-center text-[10px] font-black text-white shadow-lg border-4 border-[#020617] group-hover:scale-110 transition-transform`}>
        {step}
      </div>
      <div className="flex flex-col">
        <h4 className={`text-xs font-black uppercase tracking-widest ${color}`}>{title}</h4>
        <span className="text-[10px] text-slate-500 font-bold">{period} • <span className="text-slate-400">{status}</span></span>
      </div>
    </div>
    <div className="p-4 rounded-xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-all">
      <p className="text-[10px] leading-relaxed text-slate-400">
        {description}
      </p>
    </div>
  </div>
);

export default BusinessStrategy;
