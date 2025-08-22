import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, X, Divide, CornerDownLeft, ArrowRightLeft } from 'lucide-react';

const buttonVariants = {
  hover: { scale: 1.05 },
  tap: { scale: 0.95 }
};

const CalculatorButton = ({ onClick, className, children, "aria-label": ariaLabel, disabled }) => (
  <motion.button
    onClick={onClick}
    className={`calculator-button ${className}`}
    variants={buttonVariants}
    whileHover="hover"
    whileTap="tap"
    aria-label={ariaLabel}
    disabled={disabled}
  >
    {children}
  </motion.button>
);

const ButtonGrid = ({ handleInput, handleOperator, handleAction, handleUnit, onAddSpan, spanCount, currentValue, isMeasurementComplete, readyForFraction }) => {
  const trimmedValue = currentValue.trim();
  const isInitialUnitEntry = /^\d+['"]$/.test(trimmedValue);
  
  const isFeetLocked = !isInitialUnitEntry && trimmedValue.includes("'");
  const isInchesLocked = !isInitialUnitEntry && trimmedValue.includes('"');
  
  const isFractionStarted = trimmedValue.includes('/');
  
  let isNumberInputDisabled = isMeasurementComplete;
  if (!isNumberInputDisabled && isFractionStarted) {
    const fractionPart = trimmedValue.split('/').pop() || '';
    if (fractionPart.length > 0 && fractionPart !== '1') {
      isNumberInputDisabled = true;
    }
  }

  const isSlashDisabled = isMeasurementComplete || !readyForFraction || isFractionStarted || !trimmedValue.includes('"');
  const lastChar = trimmedValue.slice(-1);
  const isInchesButtonDisabled = isInchesLocked || (isFeetLocked && !/\d/.test(lastChar));
  
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 p-1">
      <CalculatorButton onClick={() => handleUnit('ft')} className="calculator-button-action" aria-label="Feet" disabled={isFeetLocked}>FT</CalculatorButton>
      <CalculatorButton onClick={() => handleUnit('in')} className="calculator-button-action" aria-label="Inches" disabled={isInchesButtonDisabled}>IN</CalculatorButton>
      <CalculatorButton onClick={() => handleAction('convert')} className="calculator-button-action col-span-2 text-base sm:text-xl" aria-label="Convert Units"><ArrowRightLeft className="mx-auto h-5 w-5 sm:h-6 sm:w-6 inline-block mr-2" /> Convert</CalculatorButton>
      
      <CalculatorButton onClick={() => handleAction('clear')} className="calculator-button-action" aria-label="Clear All">AC</CalculatorButton>
      <CalculatorButton onClick={() => handleAction('delete')} className="calculator-button-action" aria-label="Delete"><CornerDownLeft className="mx-auto h-6 w-6" /></CalculatorButton>
      <CalculatorButton onClick={() => handleInput('/')} className="calculator-button-number" aria-label="Fraction Slash" disabled={isSlashDisabled}>/</CalculatorButton>
      <CalculatorButton onClick={() => handleOperator('/')} className="calculator-button-operator" aria-label="Divide"><Divide className="mx-auto h-7 w-7 sm:h-8 sm:w-8" /></CalculatorButton>
      
      <CalculatorButton onClick={() => handleInput('7')} className="calculator-button-number" aria-label="7" disabled={isNumberInputDisabled}>7</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('8')} className="calculator-button-number" aria-label="8" disabled={isNumberInputDisabled}>8</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('9')} className="calculator-button-number" aria-label="9" disabled={isNumberInputDisabled}>9</CalculatorButton>
      <CalculatorButton onClick={() => handleOperator('*')} className="calculator-button-operator" aria-label="Multiply"><X className="mx-auto h-7 w-7 sm:h-8 sm:w-8" /></CalculatorButton>

      <CalculatorButton onClick={() => handleInput('4')} className="calculator-button-number" aria-label="4" disabled={isNumberInputDisabled}>4</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('5')} className="calculator-button-number" aria-label="5" disabled={isNumberInputDisabled}>5</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('6')} className="calculator-button-number" aria-label="6" disabled={isNumberInputDisabled && !(currentValue.endsWith('/1'))}>6</CalculatorButton>
      <CalculatorButton onClick={() => handleOperator('-')} className="calculator-button-operator" aria-label="Subtract"><Minus className="mx-auto h-7 w-7 sm:h-8 sm:w-8" /></CalculatorButton>
      
      <CalculatorButton onClick={() => handleInput('1')} className="calculator-button-number" aria-label="1" disabled={isNumberInputDisabled}>1</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('2')} className="calculator-button-number" aria-label="2" disabled={isNumberInputDisabled}>2</CalculatorButton>
      <CalculatorButton onClick={() => handleInput('3')} className="calculator-button-number" aria-label="3" disabled={isNumberInputDisabled}>3</CalculatorButton>
      <CalculatorButton onClick={() => handleOperator('+')} className="calculator-button-operator" aria-label="Add"><Plus className="mx-auto h-7 w-7 sm:h-8 sm:w-8" /></CalculatorButton>
      
      <CalculatorButton onClick={() => handleInput('0')} className="calculator-button-number col-span-2" aria-label="0" disabled={isNumberInputDisabled}>0</CalculatorButton>
      <CalculatorButton onClick={onAddSpan} className="calculator-button-span" aria-label={spanCount === 0 ? "Add Span" : "Next Span"}>
        {spanCount === 0 ? "Add Span" : "Next Span"}
      </CalculatorButton>
      <CalculatorButton onClick={() => handleAction('equals')} className="calculator-button-equals" aria-label="Equals">=</CalculatorButton>
    </div>
  );
};

export default ButtonGrid;