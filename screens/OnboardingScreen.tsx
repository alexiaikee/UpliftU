
import React, { useState } from 'react';
import { LOGO_SVG } from '../constants';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Daily Check-ins",
      desc: "Log your daily mood with just one tap. Track your emotional journey over time.",
      icon: (
        <div className="flex justify-center space-x-4">
          <span className="text-5xl">😊</span>
          <span className="text-5xl opacity-40">😌</span>
          <span className="text-5xl opacity-40">😟</span>
        </div>
      )
    },
    {
      title: "Private Reflections",
      desc: "Express yourself freely in your personal journal. Your data is strictly private.",
      icon: (
        <div className="w-20 h-20 mx-auto bg-[#fdf0d5] rounded-3xl flex items-center justify-center">
           <svg className="w-10 h-10 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
        </div>
      )
    },
    {
      title: "Stress Relief",
      desc: "Access bite-sized tips to manage university stress and maintain your wellbeing.",
      icon: (
        <div className="w-24 h-24 mx-auto">
           {LOGO_SVG}
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full p-8 text-center bg-[#fcfdfb] relative">
      <button 
        onClick={onComplete}
        className="absolute top-8 right-8 text-gray-400 font-bold uppercase text-[10px] tracking-widest hover:text-gray-600"
      >
        Skip
      </button>

      <div className="flex-1 flex flex-col justify-center space-y-12">
        <div className="animate-pulse">{steps[step].icon}</div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">{steps[step].title}</h2>
          <p className="text-gray-500 text-sm leading-loose px-4">{steps[step].desc}</p>
        </div>
      </div>

      <div className="pb-12 space-y-8">
        <div className="flex justify-center space-x-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-[#1b4332]' : 'w-2 bg-gray-200'}`}
            />
          ))}
        </div>
        <button
          onClick={nextStep}
          className="w-full bg-[#1b4332] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-[#2d6a4f] active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          {step === steps.length - 1 ? 'Start Journey' : 'Next Tip'}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
