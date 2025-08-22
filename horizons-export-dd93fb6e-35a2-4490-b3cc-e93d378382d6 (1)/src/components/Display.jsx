import React from 'react';
import { motion } from 'framer-motion';

const Display = ({ value, expression }) => {
  return (
    <div className="bg-slate-800/50 rounded-2xl p-4 sm:p-6 mb-4 text-right overflow-hidden">
      <motion.div
        key={expression}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-8 text-xl sm:text-2xl text-slate-400 font-mono"
      >
        {expression}
      </motion.div>
      <motion.div
        key={value}
        className="h-14 text-3xl sm:text-4xl font-bold text-white font-mono break-all flex items-center justify-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {value || '0'}
      </motion.div>
    </div>
  );
};

export default Display;