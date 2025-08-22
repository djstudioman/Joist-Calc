import React, { useState, useEffect } from 'react';
import { toast } from '@/components/ui/use-toast';
import Display from '@/components/Display';
import ButtonGrid from '@/components/ButtonGrid';
import { parseToSmallestUnit, formatFromSmallestUnit, toInchesOnlyFraction, BASE_DENOMINATOR } from '@/lib/fractionUtils';

const Calculator = ({ onValueChange, onConvert, displayMode, onAddSpan, spanCount }) => {
	const [currentValue, setCurrentValue] = useState('0');
	const [previousValue, setPreviousValue] = useState(null);
	const [operator, setOperator] = useState(null);
	const [overwrite, setOverwrite] = useState(true);
	const [isResult, setIsResult] = useState(false);
	const [isMeasurementComplete, setIsMeasurementComplete] = useState(false);
	const [readyForFraction, setReadyForFraction] = useState(false);

	useEffect(() => {
		onValueChange(currentValue);
	}, [currentValue, onValueChange]);

	const resetState = () => {
		setCurrentValue('0');
		setPreviousValue(null);
		setOperator(null);
		setOverwrite(true);
		setIsResult(false);
		setIsMeasurementComplete(false);
		setReadyForFraction(false);
	};

	const calculate = (val1, val2, op) => {
		const num1 = parseToSmallestUnit(val1);
		const num2 = parseToSmallestUnit(val2);

		if (op === '+') return num1 + num2;
		if (op === '-') return num1 - num2;
		if (op === '*') {
			return Math.round((num1 * num2) / BASE_DENOMINATOR);
		}
		if (op === '/') {
			if (num2 === 0) {
				toast({ title: 'Error', description: 'Cannot divide by zero.', variant: 'destructive' });
				return 0;
			}
			return Math.round((num1 * BASE_DENOMINATOR) / num2);
		}
		return num2;
	};

	const handleInput = (input) => {
		if (isMeasurementComplete) return;

		const isFractionSlash = input === '/';

		if (overwrite) {
			setCurrentValue(input);
			setOverwrite(false);
			setIsResult(false);
			setReadyForFraction(true);
		} else {
			let nextValue = currentValue;
			if (currentValue === '0' && input !== ' ' && input !== '/') {
				nextValue = input;
			} else if (isFractionSlash && readyForFraction && !nextValue.trim().includes('/')) {
				nextValue += '/';
			} else if (!isFractionSlash) {
				if (isResult) {
					nextValue += ` ${input}`;
					setIsResult(false);
				} else {
					nextValue += input;
				}
			} else {
				return;
			}
			setCurrentValue(nextValue.replace(/  +/g, ' '));
			if (!isFractionSlash) {
				setReadyForFraction(true);
			} else {
				setReadyForFraction(false);
			}
		}
	};

	useEffect(() => {
		const parts = currentValue.split(' ').filter(p => p !== '');
		const lastPart = parts[parts.length - 1] || '';
		const lastPartWithFraction = lastPart.includes('/') ? lastPart : null;

		if (lastPartWithFraction) {
			const fractionParts = lastPartWithFraction.split('/');
			const denominatorStr = fractionParts.length > 1 ? fractionParts[1].trim() : '';

			if (denominatorStr) {
				const denominator = parseInt(denominatorStr, 10);
				if (!isNaN(denominator) && BASE_DENOMINATOR % denominator === 0) {
					setIsMeasurementComplete(true);
				} else {
					setIsMeasurementComplete(false);
				}
			} else {
				setIsMeasurementComplete(false);
			}
		} else {
			setIsMeasurementComplete(false);
		}
	}, [currentValue, isResult]);

	const handleUnit = (unit) => {
		if (isMeasurementComplete) return;
		const unitSymbol = unit === 'ft' ? "'" : '"';
		const trimmedValue = currentValue.trim();
	
		const isInitialNumberEntry = /^\d+$/.test(trimmedValue);
		const isInitialUnitEntry = /^\d+['"]$/.test(trimmedValue);
	
		if (isInitialNumberEntry) {
			setCurrentValue(trimmedValue + unitSymbol);
		} else if (isInitialUnitEntry) {
			setCurrentValue(trimmedValue.slice(0, -1) + unitSymbol);
		} else {
			if ((unit === 'ft' && trimmedValue.includes("'")) || (unit === 'in' && trimmedValue.includes('"'))) return;
	
			if (trimmedValue.endsWith('/')) {
				setCurrentValue(trimmedValue.slice(0, -1));
			}
	
			setCurrentValue(trimmedValue + unitSymbol);
		}
	
		setOverwrite(false);
		setIsResult(false);
		setReadyForFraction(true);
	};

	const handleOperator = (nextOperator) => {
		if (previousValue && operator && !overwrite && !isResult) {
			const resultUnits = calculate(previousValue, currentValue, operator);
			const resultString = formatFromSmallestUnit(resultUnits, displayMode);
			setCurrentValue(resultString);
			setPreviousValue(resultString);
		} else {
			setPreviousValue(currentValue);
		}

		setOperator(nextOperator);
		setOverwrite(true);
		setIsResult(false);
		setIsMeasurementComplete(false);
		setReadyForFraction(false);
	};

	const handleAction = (action) => {
		switch (action) {
			case 'clear':
				resetState();
				break;
			case 'delete':
				if (overwrite) return;
				let newValue = currentValue.trim();
				newValue = newValue.slice(0, -1).trim();

				if (newValue.length === 0) {
					setCurrentValue('0');
					setOverwrite(true);
				} else {
					setCurrentValue(newValue);
				}
				setIsMeasurementComplete(false);
				const hasInchMark = newValue.includes('"');
				const hasFractionPart = newValue.includes('/')
				setReadyForFraction(hasInchMark && !hasFractionPart);
				break;
			case 'equals':
				if (!operator || previousValue === null) return;
				const resultUnits = calculate(previousValue, currentValue, operator);
				let resultString;

				if (displayMode === 'feet-inch') {
					resultString = formatFromSmallestUnit(resultUnits);
				} else {
					resultString = toInchesOnlyFraction(resultUnits);
				}

				setCurrentValue(resultString);
				setPreviousValue(null);
				setOperator(null);
				setOverwrite(true);
				setIsResult(true);
				setIsMeasurementComplete(false);
				setReadyForFraction(false);
				break;
			case 'convert':
				handleConvert();
				break;
			default:
				break;
		}
	};

	const handleConvert = () => {
		const totalUnits = parseToSmallestUnit(currentValue);
		const hasFeetMark = currentValue.includes("'");
		const hasInchMark = currentValue.includes('"');
	
		if (!hasFeetMark && !hasInchMark && totalUnits === 0) {
			toast({
				title: 'Info',
				description: "Not a measurement. Add ' or \" to convert.",
			});
			return;
		}
	
		const isInchOnlyValue = !hasFeetMark && hasInchMark;
		let newMode;
	
		if (displayMode === 'feet-inch' && isInchOnlyValue) {
			newMode = 'feet-inch'; 
		} else {
			newMode = displayMode === 'feet-inch' ? 'inch-only' : 'feet-inch';
		}
	
		let newValue;
		if (newMode === 'inch-only') {
			newValue = toInchesOnlyFraction(totalUnits);
		} else {
			newValue = formatFromSmallestUnit(totalUnits);
		}
	
		onConvert(newMode);
		setCurrentValue(newValue);
		setOverwrite(true);
		setIsResult(true);
		setIsMeasurementComplete(false);
		setReadyForFraction(newValue.includes('"') && !newValue.includes('/'));
	};


	const displayExpression = `${previousValue || ''} ${operator || ''}`;

	return (
		<div className="w-full max-w-[500px] mx-auto rounded-3xl p-2 sm:p-4 shadow-2xl glass-effect">
			<Display value={currentValue} expression={displayExpression} />
			<ButtonGrid
				handleInput={handleInput}
				handleOperator={handleOperator}
				handleAction={handleAction}
				handleUnit={handleUnit}
				onAddSpan={onAddSpan}
				spanCount={spanCount}
				currentValue={currentValue}
				isMeasurementComplete={isMeasurementComplete}
				readyForFraction={readyForFraction}
			/>
		</div>
	);
};

export default Calculator;