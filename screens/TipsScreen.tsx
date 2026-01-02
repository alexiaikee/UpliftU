
import React from 'react';
import { Screen } from '../types';
import { WELLBEING_TIPS, LOGO_SVG } from '../constants';
import Header from '../components/Header';

interface TipsScreenProps {
  setScreen: (screen: Screen) => void;
  onNotify?: () => void;
}

const TipsScreen: React.FC<TipsScreenProps> = ({ setScreen, onNotify }) => {
  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <Header onNotifyClick={onNotify} />
      
      <div className="px-6 py-4 flex flex-col space-y-4">
        <button 
          onClick={() => setScreen('dashboard')} 
          className="text-[#1b4332] font-bold text-sm flex items-center w-fit"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-6 bg-[#1b4332] rounded-full" />
          <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">Stress Relief Tips</h2>
        </div>
      </div>

      <div className="px-6 py-2 space-y-6 pb-24">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-2">Quick Wellbeing Tips</p>

        <div className="space-y-4">
          {WELLBEING_TIPS.map((tip, idx) => (
            <div 
              key={idx} 
              className={`${tip.color} p-6 rounded-[2.5rem] shadow-sm relative overflow-hidden transition-transform hover:scale-[1.01] border border-gray-100/50`}
            >
              <h3 className="text-lg font-bold text-[#1b4332] mb-3 flex items-center">
                <div className="w-5 h-5 mr-2">
                   {LOGO_SVG}
                </div>
                {tip.title}
              </h3>
              <ul className="space-y-3">
                {tip.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start">
                    <p className="text-[#1b4332] text-xs leading-relaxed font-semibold opacity-80">{item}</p>
                  </li>
                ))}
              </ul>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-black/5 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TipsScreen;
