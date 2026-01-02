
import React, { useState, useEffect } from 'react';
import { LOGO_SVG } from '../constants';

interface IntroVideoScreenProps {
  onComplete: () => void;
}

const IntroVideoScreen: React.FC<IntroVideoScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  // Auto-play the "video" steps
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const videoSteps = [
    {
      label: "Log Your Mood",
      description: "Tap an emoji to capture your current state.",
      icon: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4 animate-pulse">
            <div className="w-16 h-16 bg-[#FFD93D] rounded-2xl flex items-center justify-center text-3xl">😊</div>
            <div className="w-16 h-16 bg-[#B7E4C7] rounded-2xl flex items-center justify-center text-3xl">😌</div>
          </div>
        </div>
      )
    },
    {
      label: "Reflect Privately",
      description: "Write down your thoughts in your private journal.",
      icon: (
        <div className="w-full h-full flex flex-col justify-center px-8 space-y-3">
          <div className="h-4 w-3/4 bg-[#fdf0d5] rounded animate-bounce" />
          <div className="h-4 w-full bg-[#fdf0d5] rounded animate-bounce" style={{ animationDelay: '0.1s' }} />
          <div className="h-4 w-1/2 bg-[#fdf0d5] rounded animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>
      )
    },
    {
      label: "Track Progress",
      description: "See your emotional trends over the week.",
      icon: (
        <div className="w-full h-full flex items-end justify-around px-8 pb-4">
          <div className="w-4 bg-[#1b4332] rounded-t-lg transition-all duration-1000" style={{ height: '40%' }} />
          <div className="w-4 bg-[#1b4332] rounded-t-lg transition-all duration-1000" style={{ height: '70%' }} />
          <div className="w-4 bg-[#1b4332] rounded-t-lg transition-all duration-1000" style={{ height: '100%' }} />
          <div className="w-4 bg-[#1b4332] rounded-t-lg transition-all duration-1000" style={{ height: '60%' }} />
        </div>
      )
    },
    {
      label: "Manage Profile",
      description: "Keep your university journey personal and safe.",
      icon: (
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-[#d8f3dc] rounded-full border-4 border-white shadow-lg flex items-center justify-center overflow-hidden animate-wiggle">
            <svg className="w-12 h-12 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[#fcfdfb] text-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#d8f3dc] rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#fdf0d5] rounded-full blur-3xl opacity-20" />

      {/* Skip Button */}
      <button 
        onClick={onComplete}
        className="absolute top-10 right-6 z-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm hover:text-[#1b4332] transition-colors"
      >
        Skip Intro
      </button>

      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-12">
        <div className="w-16 h-16 animate-pulse-slow">
          {LOGO_SVG}
        </div>

        {/* The "Video" Screen Mockup */}
        <div className="w-full aspect-[4/5] max-w-[280px] bg-white rounded-[3rem] shadow-[0_20px_50px_rgba(27,67,50,0.1)] border-[8px] border-gray-50 flex flex-col overflow-hidden relative">
          <div className="flex-1 bg-gray-50 flex items-center justify-center">
            {videoSteps[step].icon}
          </div>
          <div className="p-6 bg-white space-y-2">
            <h3 className="font-bold text-[#1b4332] text-sm uppercase tracking-wide transition-all duration-500">
              {videoSteps[step].label}
            </h3>
            <p className="text-[11px] text-gray-400 font-medium leading-relaxed">
              {videoSteps[step].description}
            </p>
          </div>
          
          {/* Video Progress Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gray-100">
            <div 
              className="h-full bg-[#1b4332] transition-all duration-[3500ms] ease-linear"
              style={{ width: `${((step + 1) / videoSteps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#1b4332]">Welcome to UpliftU</h2>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Your Private Wellbeing Guide</p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-10 z-10">
        <button
          onClick={onComplete}
          className="w-full bg-[#1b4332] text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-[#2d6a4f] active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          {step === videoSteps.length - 1 ? "Let's Begin" : "Get Started"}
        </button>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite ease-in-out;
        }
        .animate-wiggle {
          animation: wiggle 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default IntroVideoScreen;
