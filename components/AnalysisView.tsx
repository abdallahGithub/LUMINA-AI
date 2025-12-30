
import React from 'react';
import { ImageAnalysis } from '../types';

interface Props {
  analysis: ImageAnalysis;
}

const AnalysisView: React.FC<Props> = ({ analysis }) => {
  return (
    <div className="space-y-6">
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.48V21M12 21.48c1.32 0 2.553-.353 3.618-1.016m-7.236 0A11.955 11.955 0 0112 21.48z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-white">Diagnostic IA</h3>
            <p className="text-xs text-zinc-400 uppercase tracking-wider">{analysis.subjectType}</p>
          </div>
        </div>
        <p className="text-zinc-300 leading-relaxed mb-4 text-sm italic">
          "{analysis.diagnosis}"
        </p>
        <div className="flex flex-wrap gap-2">
          {analysis.suggestions.map((s, i) => (
            <span key={i} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <AdjustmentMeter label="Exposition" value={analysis.enhancements.brightness} />
        <AdjustmentMeter label="Contraste" value={analysis.enhancements.contrast} />
        <AdjustmentMeter label="Vibrance" value={analysis.enhancements.saturation} />
        <AdjustmentMeter label="Chaleur" value={analysis.enhancements.temperature} />
      </div>
    </div>
  );
};

const AdjustmentMeter = ({ label, value }: { label: string; value: number }) => {
  const isPositive = value >= 0;
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium text-zinc-500">{label}</span>
        <span className={`text-xs font-bold ${isPositive ? 'text-blue-400' : 'text-orange-400'}`}>
          {isPositive ? '+' : ''}{value}
        </span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div 
          className={`h-full ${isPositive ? 'bg-blue-500' : 'bg-orange-500'} transition-all duration-1000`}
          style={{ width: `${Math.abs(value)}%` }}
        />
      </div>
    </div>
  );
};

export default AnalysisView;
