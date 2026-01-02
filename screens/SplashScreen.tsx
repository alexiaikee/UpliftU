
import React from 'react';
import { LOGO_SVG } from '../constants';

interface SplashScreenProps {
  onStart: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full bg-[#fcfdfb] py-16 px-8">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-56 h-56 bg-[#e9f5db] rounded-full flex flex-col items-center justify-center mb-8 shadow-sm">
           <div className="w-20 h-20 mb-2">
             {LOGO_SVG}
           </div>
           <h1 className="text-4xl font-bold text-[#1b4332] tracking-tighter" style={{ fontFamily: 'serif' }}>UpliftU</h1>
        </div>
      </div>
      
      <button 
        onClick={onStart}
        className="w-full bg-[#1b4332] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#2d6a4f] active:scale-[0.98] transition-all"
      >
        let's get started
      </button>
    </div>
  );
};

export default SplashScreen;
