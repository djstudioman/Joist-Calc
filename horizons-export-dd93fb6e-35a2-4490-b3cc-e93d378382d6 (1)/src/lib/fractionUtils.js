const gcd = (a, b) => {
  return b === 0 ? a : gcd(b, a % b);
};

export const BASE_DENOMINATOR = 96;

export const parseToSmallestUnit = (str) => {
  if (typeof str !== 'string' || !str.trim()) return 0;
  str = str.trim();

  let totalUnits = 0;
  const sign = str.startsWith('-') ? -1 : 1;
  if (sign === -1) {
    str = str.substring(1);
  }

  const feetParts = str.split("'");
  let inchStr = '';

  if (feetParts.length > 1) {
    const feet = parseFloat(feetParts[0]) || 0;
    totalUnits += feet * 12 * BASE_DENOMINATOR;
    inchStr = feetParts[1];
  } else {
    inchStr = feetParts[0];
  }

  inchStr = inchStr.replace(/"/g, ' ').trim();

  const inchParts = inchStr.split(' ').filter(p => p !== '');
  let inchValue = 0;

  for (let i = 0; i < inchParts.length; i++) {
    const part = inchParts[i];
    if (part.includes('/')) {
      const [numStr, denStr] = part.split('/');
      const num = parseInt(numStr, 10);
      const den = parseInt(denStr, 10);
      
      if (den !== 0 && !isNaN(num) && !isNaN(den)) {
        inchValue += Math.round((num * BASE_DENOMINATOR) / den);
      }
    } else if (!isNaN(Number(part))) {
        inchValue += Number(part) * BASE_DENOMINATOR;
    }
  }

  totalUnits += inchValue;

  return Math.round(totalUnits) * sign;
};

export const formatFromSmallestUnit = (totalUnits) => {
  if (isNaN(totalUnits)) return 'Error';
  
  const sign = totalUnits < 0 ? '-' : '';
  totalUnits = Math.abs(totalUnits);
  
  if (totalUnits === 0) return `0"`;
  
  const unitsPerFoot = 12 * BASE_DENOMINATOR;
  let feet = Math.floor(totalUnits / unitsPerFoot);
  let remainingUnits = totalUnits % unitsPerFoot;
  
  let wholeInches = Math.floor(remainingUnits / BASE_DENOMINATOR);
  let fractionUnits = remainingUnits % BASE_DENOMINATOR;

  if (fractionUnits / BASE_DENOMINATOR > 0.9999) {
      wholeInches += 1;
      fractionUnits = 0;
  }
  
  if (wholeInches === 12) {
    feet += 1;
    wholeInches = 0;
  }

  let fractionStr = '';
  if (fractionUnits > 0) {
    const commonDivisor = gcd(fractionUnits, BASE_DENOMINATOR);
    const numerator = fractionUnits / commonDivisor;
    const denominator = BASE_DENOMINATOR / commonDivisor;
    if (numerator > 0) {
        fractionStr = ` ${numerator}/${denominator}`;
    }
  }
  
  let result = '';
  if (feet > 0) {
    result += `${feet}'`;
  }
  
  if (wholeInches > 0 || fractionStr.trim() !== '') {
     if (result !== '' && (wholeInches > 0 || fractionStr.trim() !== '')) result += ' ';
     
     let inchPart = '';
     if (wholeInches > 0) {
       inchPart += wholeInches;
     }
     inchPart += fractionStr;
     result += `${inchPart.trim()}"`;
  } else if (feet > 0) {
     result += ' 0"';
  } else if (feet === 0 && wholeInches === 0 && fractionStr.trim() === '') {
      return `0"`;
  }
  
  return `${sign}${result.trim()}`;
};

export const toInchesOnlyFraction = (totalUnits) => {
    if (isNaN(totalUnits)) return 'Error';

    const sign = totalUnits < 0 ? '-' : '';
    totalUnits = Math.abs(totalUnits);

    if (totalUnits === 0) return '0"';

    let wholeInches = Math.floor(totalUnits / BASE_DENOMINATOR);
    let fractionUnits = totalUnits % BASE_DENOMINATOR;

    if (fractionUnits / BASE_DENOMINATOR > 0.9999) {
        wholeInches += 1;
        fractionUnits = 0;
    }

    let fractionStr = '';
    if (fractionUnits > 0) {
        const commonDivisor = gcd(fractionUnits, BASE_DENOMINATOR);
        const numerator = fractionUnits / commonDivisor;
        const denominator = BASE_DENOMINATOR / commonDivisor;
        if (numerator > 0) {
           fractionStr = ` ${numerator}/${denominator}`;
        }
    }

    if (wholeInches === 0 && fractionStr.trim() === '') return '0"';
    
    let result = '';
    if (wholeInches > 0) {
        result += wholeInches;
    }
    result += fractionStr;
    
    return `${sign}${result.trim()}"`;
};