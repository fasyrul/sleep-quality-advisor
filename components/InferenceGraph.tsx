import React from 'react';

interface InferenceGraphProps {
  sleepHours: number;
  screenTime: number;
  stressLevel: number;
  score: number; // 0 - 100
}

// Helper component for drawing a single Fuzzy Graph
const FuzzyPlot = ({ 
  title, 
  value, 
  min, 
  max, 
  unit,
  sets 
}: { 
  title: string, 
  value: number, 
  min: number, 
  max: number, 
  unit: string,
  sets: { color: string, label: string, points: string, active?: boolean }[]
}) => {
  const w = 300;
  const h = 60;
  const bottom = 55;
  const top = 5;

  // Map value X to SVG X
  const mapX = (v: number) => ((v - min) / (max - min)) * w;
  
  // Map value Y (0-1) to SVG Y
  const mapY = (v: number) => bottom - (v * (bottom - top));

  // Parse points string "x,y x,y" to SVG path commands
  const getPath = (pointsStr: string) => {
    const points = pointsStr.trim().split(' ').map(p => {
      const [x, y] = p.split(',').map(Number);
      return `${mapX(x)} ${mapY(y)}`;
    });
    return `M ${points.join(' ')}`; 
  };

  const currentX = mapX(value);

  return (
    <div className="mb-4 relative">
      <div className="flex justify-between items-center text-[10px] uppercase tracking-wider mb-2 px-1">
        <span className="text-slate-400 font-bold">{title}</span>
        <span className="text-indigo-300 font-mono bg-indigo-900/30 px-2 py-0.5 rounded border border-indigo-500/30">{value} {unit}</span>
      </div>
      
      <div className="relative w-full h-[60px] bg-slate-900/40 rounded-lg border border-slate-700/50 overflow-hidden">
        <svg className="w-full h-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
           {/* Grid Lines */}
           <line x1="0" y1={bottom} x2={w} y2={bottom} stroke="#334155" strokeWidth="1" />
           <line x1="0" y1={top} x2={w} y2={top} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />

           {/* Fuzzy Sets */}
           {sets.map((set, i) => (
             <React.Fragment key={i}>
                <path 
                  d={getPath(set.points) + ` L ${mapX(max)} ${mapY(0)} L ${mapX(min)} ${mapY(0)} Z`} 
                  fill={set.color} 
                  fillOpacity="0.15" 
                  stroke="none"
                />
                <path 
                  d={getPath(set.points)} 
                  fill="none" 
                  stroke={set.color} 
                  strokeWidth="2"
                  className="drop-shadow-sm opacity-80"
                />
             </React.Fragment>
           ))}

           {/* Current Value Line */}
           <line 
             x1={currentX} y1={bottom} x2={currentX} y2={top} 
             stroke="white" strokeWidth="2" strokeDasharray="3 3" 
             className="opacity-60"
           />
           <circle cx={currentX} cy={bottom} r="3" fill="white" className="drop-shadow-md" />
        </svg>

        {/* Labels for sets */}
        <div className="absolute top-1 left-2 flex gap-3 pointer-events-none">
           {sets.map((s, i) => (
             <span key={i} style={{color: s.color}} className="text-[9px] font-black opacity-90 drop-shadow-md tracking-tight">
               {s.label}
             </span>
           ))}
        </div>
      </div>
    </div>
  );
}


const InferenceGraph: React.FC<InferenceGraphProps> = ({ sleepHours, screenTime, stressLevel, score }) => {
  
  // Fuzzy set definitions omitted for brevity - kept same as before but inside the component
  const sleepSets = [
    { label: 'SHORT', color: '#f43f5e', points: '0,1 4,1 6,0' },
    { label: 'OPTIMAL', color: '#4ade80', points: '5,0 7,1 8.5,1 9.5,0' },
    { label: 'LONG', color: '#facc15', points: '8.5,0 10,1 12,1' },
  ];

  const screenSets = [
    { label: 'SAFE', color: '#4ade80', points: '0,1 1,1 2.5,0' },
    { label: 'MODERATE', color: '#facc15', points: '1,0 2,1 3,0' },
    { label: 'HARMFUL', color: '#f43f5e', points: '2,0 3.5,1 6,1' },
  ];

  const stressSets = [
    { label: 'LOW', color: '#4ade80', points: '0,1 2,1 5,0' },
    { label: 'MED', color: '#facc15', points: '2,0 5,1 8,0' },
    { label: 'HIGH', color: '#f43f5e', points: '5,0 8,1 10,1' },
  ];

  const outputSets = [
    { label: 'POOR', color: '#f43f5e', points: '0,1 40,1 60,0' },
    { label: 'OKAY', color: '#facc15', points: '40,0 65,1 90,0' },
    { label: 'GOOD', color: '#4ade80', points: '70,0 90,1 100,1' },
  ];

  return (
    <div className="w-full bg-slate-800/40 backdrop-blur-md rounded-3xl border border-white/10 p-8">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
        </div>
        <div>
           <h3 className="text-sm font-bold text-white uppercase tracking-widest">
               System Internals
           </h3>
           <p className="text-[10px] text-slate-400 font-mono">LIVE FUZZY LOGIC VISUALIZATION</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {/* INPUT LAYER */}
        <div className="space-y-4">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Input Layer (Fuzzification)</div>
            
            <FuzzyPlot 
                title="Sleep Duration" 
                value={sleepHours} 
                min={0} max={12} unit="h"
                sets={sleepSets} 
            />
            
            <FuzzyPlot 
                title="Screen Time" 
                value={screenTime} 
                min={0} max={6} unit="h"
                sets={screenSets} 
            />

            <FuzzyPlot 
                title="Stress Level" 
                value={stressLevel} 
                min={0} max={10} unit=""
                sets={stressSets} 
            />
        </div>

        {/* OUTPUT LAYER */}
        <div className="space-y-4 md:border-l md:border-white/5 md:pl-12">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 md:mt-0 mt-8">Output Layer (Defuzzification)</div>
            
            <FuzzyPlot 
                title="Sleep Quality Score" 
                value={score} 
                min={0} max={100} unit="%"
                sets={outputSets} 
            />

            <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 mt-6">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-[10px] uppercase font-bold text-slate-400">Method</span>
                 <span className="text-[10px] font-mono text-indigo-300">CENTROID</span>
               </div>
               <p className="text-[11px] text-slate-400 leading-relaxed italic">
                 The final crisp value is calculated by finding the center of gravity of the aggregated fuzzy set.
               </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default InferenceGraph;