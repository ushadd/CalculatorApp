import React, { useState } from 'react';
import './index.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleNumber = (num) => {
    setDisplay(prev => (prev === '0' ? num : prev + num));
  };

  const handleOperator = (op) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const result = Function(`"use strict"; return (${equation + display})`)();
      setDisplay(String(result));
      setEquation('');
    } catch (error) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  return (
    <div className="calc-container">
      <div className="calc-screen">
        <div className="calc-equation">{equation}</div>
        <div className="calc-display">{display}</div>
      </div>
      <div className="calc-grid">
        <button className="calc-btn span-two" onClick={clear}>AC</button>
        <button className="calc-btn op-btn" onClick={() => handleOperator('/')}>÷</button>
        <button className="calc-btn op-btn" onClick={() => handleOperator('*')}>×</button>

        {[7, 8, 9].map(num => (
          <button key={num} className="calc-btn" onClick={() => handleNumber(num.toString())}>
            {num}
          </button>
        ))}
        <button className="calc-btn op-btn" onClick={() => handleOperator('-')}>-</button>

        {[4, 5, 6].map(num => (
          <button key={num} className="calc-btn" onClick={() => handleNumber(num.toString())}>
            {num}
          </button>
        ))}
        <button className="calc-btn op-btn" onClick={() => handleOperator('+')}>+</button>

        {[1, 2, 3].map(num => (
          <button key={num} className="calc-btn" onClick={() => handleNumber(num.toString())}>
            {num}
          </button>
        ))}
        <button className="calc-btn eq-btn" onClick={calculate}>=</button>

        <button className="calc-btn" onClick={() => handleNumber('0')}>0</button>
        <button className="calc-btn" onClick={() => handleNumber('.')}>.</button>
      </div>
    </div>
  );
};

export default Calculator;