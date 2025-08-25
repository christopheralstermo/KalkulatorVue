export function handleClick(display, value, shiftActive) {
    if (value === 'DEL') {
        return display.slice(0, -1) || '0';
    } else if (value === 'AC') {
        return '0';
    } else if (value === 'SHIFT' || value === 'ALPHA' || value === 'OPTN' || value === 'MENU' ||
        value === '↑' || value === '↓' || value === '←' || value === '→' || value === 'S<=>D' ||
        value === 'STO' || value === 'ENG' || value === 'M+') {
        return display;
    } else if (['sin', 'cos', 'tan', 'log', 'ln', '√', 'x²', 'x³', 'x^', 'x⁻¹', 'Abs', 'arcsin', 'arccos', 'arctan', 'log10'].includes(value)) {
        return display === '0' ? `${value}(` : `${display}${value}(`;
    } else if (value === '(-)' || value === ',') {
        return display === '0' ? value : `${display}${value}`;
    } else if (value === '*10^x') {
        return display === '0' ? '10^(' : `${display}*10^(`;
    } else if (value === 'Ans') {
        return display;
    } else if (display === '0' && !['+', '-', '*', '/', '.'].includes(value)) {
        return value;
    } else {
        return display + value;
    }
}

export function calculate(display, shiftActive) {
    try {
        let expression = display;
        // Håndter trigonometriske funksjoner
        if (display.includes('arcsin')) {
            expression = expression.replace(/arcsin\(/g, 'Math.asin(');
        } else if (display.includes('sin') && shiftActive) {
            expression = expression.replace(/sin\(/g, 'Math.asin(');
        } else {
            expression = expression.replace(/sin\(/g, 'Math.sin(Math.PI/180*');
        }
        if (display.includes('arccos')) {
            expression = expression.replace(/arccos\(/g, 'Math.acos(');
        } else if (display.includes('cos') && shiftActive) {
            expression = expression.replace(/cos\(/g, 'Math.acos(');
        } else {
            expression = expression.replace(/cos\(/g, 'Math.cos(Math.PI/180*');
        }
        if (display.includes('arctan')) {
            expression = expression.replace(/arctan\(/g, 'Math.atan(');
        } else if (display.includes('tan') && shiftActive) {
            expression = expression.replace(/tan\(/g, 'Math.atan(');
        } else {
            expression = expression.replace(/tan\(/g, 'Math.tan(Math.PI/180*');
        }
        // Håndter logaritme med valgfri base (log(b,a) = log(a)/log(b))
        if (display.includes('log')) {
            expression = expression.replace(/log\(([\d.]+),([^)]+)\)/g, 'Math.log($2)/Math.log($1)');
        }
        expression = expression
            .replace(/√/g, 'Math.sqrt')
            .replace(/x²/g, '**2')
            .replace(/x³/g, '**3')
            .replace(/x\^/g, '**')
            .replace(/log10/g, 'Math.log10')
            .replace(/ln/g, 'Math.log')
            .replace(/Abs/g, 'Math.abs')
            .replace(/\*10\^/g, '*Math.pow(10,')
            .replace(/x⁻¹/g, '**-1');

        let result = eval(expression);
        // Konverter invers trigonometriske resultater til grader
        if (display.includes('arcsin') || display.includes('arccos') || display.includes('arctan') ||
            (shiftActive && (display.includes('sin') || display.includes('cos') || display.includes('tan')))) {
            if (isNaN(result) || !isFinite(result)) {
                return 'Error';
            }
            result = result * (180 / Math.PI);
        }
        if (isNaN(result) || !isFinite(result)) {
            return 'Error';
        }
        return result.toFixed(8).replace(/\.?0+$/, '');
    } catch (error) {
        console.error('Evalueringsfeil:', error.message);
        return 'Error';
    }
}