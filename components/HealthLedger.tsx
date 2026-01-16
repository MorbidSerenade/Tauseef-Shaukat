
import React from 'react';

interface HealthLedgerProps {
  animalName: string;
  vaccinations: { core: string[]; nonCore: string[] };
}

const HealthLedger: React.FC<HealthLedgerProps> = ({ animalName, vaccinations }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="glass-morphism p-8 space-y-8 relative group">
      <div className="flex justify-between items-center border-b border-white/5 pb-4">
        <h4 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37]">Health Ledger: {animalName}</h4>
        <button 
          onClick={handlePrint}
          className="text-[9px] uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-[#D4AF37] transition-all flex items-center space-x-2"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
          <span>Print Guidelines</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
            <span>Core Protocol</span>
          </span>
          <ul className="space-y-3">
            {vaccinations.core.map((v, i) => (
              <li key={i} className="flex items-start space-x-3">
                <div className="mt-1 w-3 h-3 border border-[#D4AF37]/40 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#D4AF37]" />
                </div>
                <span className="text-[11px] font-light leading-snug">{v}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 border border-[#D4AF37] rounded-full" />
            <span>Lifestyle (Non-Core)</span>
          </span>
          <ul className="space-y-3">
            {vaccinations.nonCore.map((v, i) => (
              <li key={i} className="flex items-start space-x-3">
                <div className="mt-1 w-3 h-3 border border-white/20" />
                <span className="text-[11px] font-light opacity-60 leading-snug">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HealthLedger;
