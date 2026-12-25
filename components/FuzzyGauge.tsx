import React from 'react';
import { SleepQuality } from '../types';

interface FuzzyGaugeProps {
  score: number; // 0-100
  quality: SleepQuality;
}

const FuzzyGauge: React.FC<FuzzyGaugeProps> = ({ score, quality }) => {
  const rotation = (score / 100) * 180 - 90;

  const getEmoji = () => {
    switch (quality) {
      case 'GOOD': return '😴';
      case 'OKAY': return '😐';
      case 'POOR': return '😪';
      default: return '🤔';
    }
  };

  const getColor = () => {
    switch (quality) {
      case 'GOOD': return '#10b981';
      case 'OKAY': return '#f59e0b';
      case 'POOR': return '#f43f5e';
      default: return '#64748b';
    }
  };

  const radius = 120;
  const strokeWidth = 28;
  const cx = 150;
  const cy = 140;
  const arcPath = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - score / 100);

  return (
    <div className="relative flex flex-col items-center justify-center pt-8 pb-4">
      <div className="relative w-80 h-44">
        
        {/* Dynamic Glow Layer */}
        <div 
          className="absolute top-10 left-1/2 -translate-x-1/2 w-64 h-32 blur-[60px] opacity-30 transition-all duration-1000 -z-10"
          style={{ backgroundColor: getColor() }}
        ></div>

        <svg className="w-full h-full overflow-visible" viewBox="0 0 300 160">
          <defs>
            <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
               <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
               <feOffset dx="0" dy="5" result="offsetblur" />
               <feComponentTransfer>
                  <feFuncA type="linear" slope="0.5" />
               </feComponentTransfer>
               <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
               </feMerge>
            </filter>
          </defs>

          {/* Background Track */}
          <path 
            d={arcPath}
            fill="none"
            stroke="url(#trackGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Value Arc */}
          <path 
            d={arcPath}
            fill="none"
            stroke={getColor()}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 1s ease' }}
            filter="url(#shadow)"
          />

          {/* Marker Ticks */}
          {[0, 25, 50, 75, 100].map(tick => {
             const angle = (tick / 100) * Math.PI + Math.PI;
             const tx = cx + (radius + 15) * Math.cos(angle);
             const ty = cy + (radius + 15) * Math.sin(angle);
             return <circle key={tick} cx={tx} cy={ty} r="2" fill="#475569" opacity="0.5" />;
          })}
        </svg>

        {/* Needle */}
        <div className="absolute top-[22%] left-0 w-full h-full z-20 pointer-events-none">
           <div 
             className="absolute bottom-[20%] left-1/2 w-0 h-0"
             style={{ 
               transform: `translateX(-50%) rotate(${rotation}deg)`,
               transition: 'transform 1.2s cubic-bezier(0.68, -0.6, 0.32, 1.6)' 
             }}
           >
              <div className="absolute bottom-[-10px] left-[-3px] w-1.5 h-36 bg-white rounded-full shadow-2xl origin-bottom"></div>
              <div className="absolute bottom-[-14px] left-[-14px] w-7 h-7 bg-slate-900 border-4 border-slate-700 rounded-full shadow-lg"></div>
           </div>
        </div>

        {/* Emoji Overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-6xl drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] z-10 animate-float select-none">
          {getEmoji()}
        </div>
      </div>
    </div>
  );
};

export default FuzzyGauge;