
import React, { useState } from 'react';
import { StateRegulation } from '../types';

interface LegalWidgetProps {
  regulations: StateRegulation[];
}

const LegalWidget: React.FC<LegalWidgetProps> = ({ regulations }) => {
  const [selectedState, setSelectedState] = useState(regulations[0]?.state || "");
  const current = regulations.find(r => r.state === selectedState);

  return (
    <div className="glass-morphism p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37]">Legal Framework</h4>
        <select 
          className="bg-black/50 border border-white/10 text-[10px] uppercase tracking-widest p-2 outline-none focus:border-[#D4AF37]"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
        >
          {regulations.map(r => (
            <option key={r.state} value={r.state}>{r.state}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className={`w-2 h-2 rounded-full ${current?.permitRequired ? 'bg-red-500' : 'bg-green-500'}`} />
          <span className="text-[11px] uppercase tracking-[0.2em] font-bold">
            {current?.permitRequired ? 'Permit Required' : 'No Specialized Permit'}
          </span>
        </div>
        <p className="text-xs italic opacity-70 leading-relaxed min-h-[4rem]">
          {current?.notes || "Select a state to view specific local ordinances and zoning requirements."}
        </p>
      </div>

      <div className="pt-4 border-t border-white/5">
        <p className="text-[8px] uppercase tracking-widest opacity-30">
          Disclaimer: Data is for informational purposes. Always consult local fish & wildlife authorities.
        </p>
      </div>
    </div>
  );
};

export default LegalWidget;
