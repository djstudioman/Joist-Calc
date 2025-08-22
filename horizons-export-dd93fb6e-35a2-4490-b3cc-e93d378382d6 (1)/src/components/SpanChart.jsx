import React from 'react';
import { Button } from '@/components/ui/button';
import { formatFromSmallestUnit, toInchesOnlyFraction } from '@/lib/fractionUtils';
import { Ruler, Trash2 } from 'lucide-react';

const SpanChart = ({ spans, onClearSpans, displayMode }) => {

  const formatSpan = (spanUnits) => {
    if (displayMode === 'inch-only') {
      return toInchesOnlyFraction(spanUnits);
    }
    return formatFromSmallestUnit(spanUnits);
  };

  return (
    <div className="w-full max-w-md lg:max-w-lg mx-auto rounded-3xl p-6 shadow-2xl glass-effect mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Ruler className="text-yellow-400" />
          Span Chart
        </h2>
        <div className="flex items-center gap-2">
          {spans.length > 0 && (
             <Button variant="ghost" size="icon" onClick={onClearSpans} className="text-slate-400 hover:text-red-500 hover:bg-red-500/10">
                <Trash2 className="h-5 w-5" />
             </Button>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="bg-slate-900/50 rounded-lg p-4 min-h-[10rem] transition-all duration-300">
          {spans.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-400">Your spans will appear here.</p>
            </div>
          ) : (
            <ul className="space-y-2">
                {spans.map((spanUnits, index) => (
                  <li
                    key={`${displayMode}-${index}`}
                    className="flex justify-between items-center bg-slate-800/70 p-3 rounded-md"
                  >
                    <span className="font-mono text-lg text-slate-300">Span {index + 1}:</span>
                    <span className="font-bold text-xl text-white">{formatSpan(spanUnits)}</span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpanChart;