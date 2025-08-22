// Updated measurement completion logic

const isMeasurementComplete = (denominator, completedFraction) => {
    const validDenominators = [2, 4, 6, 8, 16];
    if (validDenominators.includes(denominator)) {
        return true;
    }
    // Check for valid X/16 fractions
    if (denominator === 16 && completedFraction) {
        const [numerator, total] = completedFraction.split('/').map(Number);
        return total === 16 && numerator >= 0 && numerator <= 16;
    }
    return false;
};

export default isMeasurementComplete;