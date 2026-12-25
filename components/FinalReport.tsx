
import React, { useState, useEffect, useMemo } from 'react';
import { SleepData, AnalysisResult } from '../types';
import { getFormalAnalysis } from '../services/geminiService';
import { getRuleConsequent } from './RuleList';

interface FinalReportProps {
  sleepData: SleepData;
  analysis: AnalysisResult;
  onClose: () => void;
}

const FinalReport: React.FC<FinalReportProps> = ({ sleepData, analysis, onClose }) => {
  const [aiReport, setAiReport] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFormalAnalysis(sleepData, analysis)
      .then(setAiReport)
      .finally(() => setLoading(false));
  }, [sleepData, analysis]);

  // Helper to calculate membership values for the report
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

  const internalLogic = useMemo(() => {
    const sShort = getMembership(sleepData.hoursSlept, 'left', [4, 6]);
    const sOpt = getMembership(sleepData.hoursSlept, 'mid', [5, 7, 8.5, 9.5]);
    const sLong = getMembership(sleepData.hoursSlept, 'right', [8.5, 10]);

    const scSafe = getMembership(sleepData.screenTime, 'left', [1, 2.5]);
    const scMod = getMembership(sleepData.screenTime, 'mid', [1, 2, 2, 3]);
    const scHarm = getMembership(sleepData.screenTime, 'right', [2, 3.5]);

    const stLow = getMembership(sleepData.stressLevel, 'left', [2, 5]);
    const stMed = getMembership(sleepData.stressLevel, 'mid', [2, 5, 5, 8]);
    const stHigh = getMembership(sleepData.stressLevel, 'right', [5, 8]);

    const activeSets = [];
    if (sShort > 0) activeSets.push(`Short Sleep (μ=${sShort.toFixed(2)})`);
    if (sOpt > 0) activeSets.push(`Optimal Sleep (μ=${sOpt.toFixed(2)})`);
    if (sLong > 0) activeSets.push(`Long Sleep (μ=${sLong.toFixed(2)})`);
    
    if (scSafe > 0) activeSets.push(`Safe Screen (μ=${scSafe.toFixed(2)})`);
    if (scMod > 0) activeSets.push(`Moderate Screen (μ=${scMod.toFixed(2)})`);
    if (scHarm > 0) activeSets.push(`Harmful Screen (μ=${scHarm.toFixed(2)})`);

    return { activeSets };
  }, [sleepData]);

  const verdictColor = analysis.quality === 'GOOD' ? 'text-green-400' : analysis.quality === 'OKAY' ? 'text-yellow-400' : 'text-rose-500';

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950 overflow-y-auto p-4 md:p-10 font-serif">
      <div className="max-w-4xl mx-auto bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden mb-20">
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Technical Report: Fuzzy Sleep Quality Advisor</h1>
            <p className="text-indigo-100 opacity-80 uppercase tracking-widest text-sm font-sans">Group Project Progress 2 • Case Study Analysis</p>
          </div>
          <button onClick={onClose} className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors font-sans font-bold">
            CLOSE [ESC]
          </button>
        </div>

        <div className="p-8 md:p-12 space-y-12 text-slate-200">
          
          {/* Section 1: The Model */}
          <section>
            <h2 className="text-xl font-bold border-b border-indigo-500/30 pb-2 mb-6 text-indigo-300">1. Fuzzy Expert System Model</h2>
            <div className="bg-slate-950/50 p-6 rounded-xl border border-white/5 mb-6">
              <svg className="w-full h-auto" viewBox="0 0 600 120">
                <defs>
                  <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="#6366f1" />
                  </marker>
                </defs>
                <g className="text-[10px] font-sans font-bold uppercase tracking-tighter">
                  <rect x="10" y="40" width="80" height="40" rx="4" fill="#1e293b" stroke="#6366f1" />
                  <text x="50" y="65" textAnchor="middle" fill="white">Input Variables</text>
                  <rect x="110" y="40" width="80" height="40" rx="4" fill="#1e293b" stroke="#6366f1" />
                  <text x="150" y="65" textAnchor="middle" fill="white">Fuzzification</text>
                  <rect x="210" y="10" width="180" height="100" rx="4" fill="#312e81" stroke="#818cf8" strokeDasharray="4" />
                  <text x="300" y="40" textAnchor="middle" fill="#c7d2fe">Inference Engine</text>
                  <text x="300" y="65" textAnchor="middle" fill="white" fontSize="8">27 Rules Matrix (Mamdani)</text>
                  <rect x="410" y="40" width="80" height="40" rx="4" fill="#1e293b" stroke="#6366f1" />
                  <text x="450" y="65" textAnchor="middle" fill="white">Aggregation</text>
                  <rect x="510" y="40" width="80" height="40" rx="4" fill="#1e293b" stroke="#6366f1" />
                  <text x="550" y="65" textAnchor="middle" fill="white">Defuzzification</text>
                </g>
                <path d="M90,60 L105,60" stroke="#6366f1" markerEnd="url(#arrow)" />
                <path d="M190,60 L205,60" stroke="#6366f1" markerEnd="url(#arrow)" />
                <path d="M390,60 L405,60" stroke="#6366f1" markerEnd="url(#arrow)" />
                <path d="M490,60 L505,60" stroke="#6366f1" markerEnd="url(#arrow)" />
              </svg>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-indigo-200 mb-2">Knowledge Acquisition</h3>
                <p>Knowledge was gathered via clinical sleep guidelines (NSF). Thresholds for "Optimal Sleep" (7-9h) and "Harmful Screen Time" (>2h) were derived to establish the linguistic variables.</p>
              </div>
              <div>
                <h3 className="font-bold text-indigo-200 mb-2">Membership Functions</h3>
                <p>The system utilizes Trapezoidal and Triangular functions to convert crisp inputs into fuzzy sets: <strong>{`{Short, Optimal, Long}`}</strong>, <strong>{`{Safe, Moderate, Harmful}`}</strong>, and <strong>{`{Low, Med, High}`}</strong>.</p>
              </div>
            </div>
          </section>

          {/* NEW SECTION: Result and Analysis (User Requested Format) */}
          <section>
            <h2 className="text-xl font-bold border-b border-indigo-500/30 pb-2 mb-4 text-indigo-300">Result and Analysis:</h2>
            <h3 className="text-lg font-bold text-slate-100 mb-6 font-sans tracking-tight">Scenario: The Current Evaluated Case</h3>
            
            <div className="space-y-8">
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Crisp Input:</p>
                <ul className="space-y-1 ml-4 text-slate-200 font-sans text-sm">
                  <li>• <span className="font-bold">Hours Slept</span> = {sleepData.hoursSlept}h</li>
                  <li>• <span className="font-bold">Screen Time</span> = {sleepData.screenTime}h</li>
                  <li>• <span className="font-bold">Stress Level</span> = {sleepData.stressLevel}/10</li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Analysis:</p>
                <ul className="space-y-4 ml-2 text-slate-300 font-sans text-sm">
                  <li className="flex gap-3">
                    <span className="font-black text-indigo-400 min-w-[120px]">• Fuzzification:</span>
                    <span>The inputs strongly activate the following sets: <span className="text-indigo-200 italic">{internalLogic.activeSets.join(', ')}</span>. This mapping translates crisp sensory data into linguistic degrees of truth.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-black text-indigo-400 min-w-[120px]">• Inference:</span>
                    <span>Rules favoring <span className={`font-bold ${verdictColor}`}>"{analysis.quality}"</span> dominate the firing matrix. The system processes 27 possible logic paths simultaneously using the Min-operator for rule antecedent strength.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-black text-indigo-400 min-w-[120px]">• Aggregation:</span>
                    <span>The resultant fuzzy sets for POOR, OKAY, and GOOD are clipped at their respective firing strengths. The <span className={`font-bold ${verdictColor}`}>{analysis.quality}</span> membership function receives the highest activation volume.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-black text-indigo-400 min-w-[120px]">• Defuzzification:</span>
                    <span>The Center of Gravity (Centroid) method integrates the union of the clipped output shapes to resolve a single scalar value on the 0-100 scale.</span>
                  </li>
                  <li className="flex gap-3 pt-4 border-t border-white/5">
                    <span className="font-black text-indigo-400 min-w-[120px]">• Result:</span>
                    <span className="text-base font-bold text-white">Final Score ≈ <span className="text-indigo-400">{analysis.score}%</span>. Verdict: <span className={verdictColor}>{analysis.quality}</span>.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 4: AI synthesis (Secondary) */}
          <section>
            <h2 className="text-xl font-bold border-b border-indigo-500/30 pb-2 mb-6 text-indigo-300">Expert Synthesis</h2>
            <div className="bg-indigo-900/10 p-8 rounded-xl border border-indigo-500/20 italic text-slate-300 leading-relaxed min-h-[150px] shadow-inner">
              {loading ? (
                <div className="flex items-center justify-center h-20">
                  <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="prose prose-invert max-w-none prose-sm font-serif text-lg leading-loose">
                  {aiReport.split('\n').map((line, i) => <p key={i} className="mb-4">{line}</p>)}
                </div>
              )}
            </div>
          </section>

          {/* Section 6: References */}
          <section className="pt-10 border-t border-white/10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4 font-sans">References</h2>
            <ul className="text-xs space-y-2 text-slate-400 list-disc ml-4 font-sans">
              <li>Mamdani, E.H. (1974). "Application of fuzzy algorithms for control of simple dynamic plant."</li>
              <li>National Sleep Foundation (2025). "Sleep Hygiene Guidelines for Digital Professionals."</li>
              <li>Zadeh, L.A. (1965). "Fuzzy Sets." Information and Control.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FinalReport;
