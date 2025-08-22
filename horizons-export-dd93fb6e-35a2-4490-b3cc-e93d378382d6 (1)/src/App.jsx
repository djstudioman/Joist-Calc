import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calculator as CalculatorIcon } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import Calculator from '@/components/Calculator';
import SpanChart from '@/components/SpanChart';
import SavedMeasurements from '@/components/SavedMeasurements';
import { parseToSmallestUnit } from '@/lib/fractionUtils';

function App() {
  const [currentCalculatorValue, setCurrentCalculatorValue] = useState('0');
  const [displayMode, setDisplayMode] = useState('feet-inch');
  const [spans, setSpans] = useState([]);
  const [initialSpan, setInitialSpan] = useState(null);

  const handleConversion = (newMode) => {
    setDisplayMode(newMode);
  };

  const handleAddSpan = () => {
    const currentUnits = parseToSmallestUnit(currentCalculatorValue);
    
    if (spans.length === 0) { 
      if (currentUnits === 0) return;
      setInitialSpan(currentUnits);
      setSpans([currentUnits]);
    } else { 
      if (initialSpan === null) return;
      const lastSpan = spans[spans.length - 1];
      const nextSpan = lastSpan + initialSpan;
      setSpans([...spans, nextSpan]);
    }
  };

  const handleClearSpans = () => {
    setSpans([]);
    setInitialSpan(null);
  };

  return (
    <>
      <Helmet>
        <title>Joist Calculator</title>
        <meta name="description" content="A sleek, modern calculator for joist measurements in feet, inches, and fractions." />
        <meta property="og:title" content="Joist Calculator" />
        <meta property="og:description" content="A sleek, modern calculator for joist measurements in feet, inches, and fractions." />
      </Helmet>

      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-900 text-white flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            <CalculatorIcon className="w-7 h-7 md:w-9 md:h-9 text-yellow-400" />
            Joist Calculator
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md lg:max-w-lg flex flex-col items-center gap-8"
        >
          <Calculator 
            onValueChange={setCurrentCalculatorValue}
            onConvert={handleConversion} 
            displayMode={displayMode}
            onAddSpan={handleAddSpan}
            spanCount={spans.length}
          />
          <SpanChart 
            spans={spans}
            onClearSpans={handleClearSpans}
            displayMode={displayMode}
          />
          <SavedMeasurements currentCalculatorValue={currentCalculatorValue} />
        </motion.div>
        <Toaster />
      </main>
    </>
  );
}

export default App;