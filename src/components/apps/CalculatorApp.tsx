import { useState } from 'react';

export const CalculatorApp = () => {
  const [val, setVal] = useState('0');

  const click = (s: string) => {
    if (s === 'C') {
      setVal('0');
    } else if (s === '=') {
      try {
        const evalVal = eval(val.replace(/×/g, '*').replace(/÷/g, '/'));
        setVal(String(evalVal));
      } catch {
        setVal('Error');
      }
    } else {
      if (val === '0' || val === 'Error') {
        setVal(s);
      } else {
        setVal(p => p + s);
      }
    }
  };

  const rows = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', 'Delete', '='],
  ];

  return (
    <div className="h-full flex flex-col justify-between p-4 bg-[#1b1b1d] text-white">
      {/* Screen */}
      <div className="bg-black/25 border border-white/5 rounded-2xl p-4 text-right mb-4 flex-1 flex flex-col justify-end select-all">
        <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider mb-1 block select-none">Calculator</span>
        <div className="text-2xl font-bold tracking-tight truncate font-mono text-[#007AFF]">{val}</div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-2">
        {rows.map((row, ri) => (
          <div key={ri} className="flex gap-2">
            {row.map(btn => {
              const isOp = ['÷', '×', '-', '+', '='].includes(btn);
              const isC = btn === 'C';
              return (
                <button
                  key={btn}
                  onClick={() => {
                    if (btn === 'Delete') {
                      setVal(p => (p.length > 1 ? p.slice(0, -1) : '0'));
                    } else {
                      click(btn);
                    }
                  }}
                  className={`flex-1 h-12 rounded-xl text-[13px] font-bold transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center justify-center ${
                    isOp
                      ? 'bg-gradient-to-br from-[#007AFF] to-[#5856D6] text-white'
                      : isC
                      ? 'bg-[#FF453A]/20 text-[#FF453A] border border-[#FF453A]/20 hover:bg-[#FF453A]/30'
                      : 'bg-white/5 border border-white/8 text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {btn === 'Delete' ? '⌫' : btn}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
