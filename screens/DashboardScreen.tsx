
import React from 'react';
import { User, Screen, MoodEntry } from '../types';
import Header from '../components/Header';
import { MOTIVATION_QUOTES } from '../constants';

interface DashboardScreenProps {
  user: User | null;
  setScreen: (screen: Screen) => void;
  moods: MoodEntry[];
  onNotify?: () => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, setScreen, moods, onNotify }) => {
  const getTimeOfDay = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Morning';
    if (hours < 18) return 'Afternoon';
    return 'Evening';
  };

  // Uses local system time to change quote each day
  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const diff = today.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const quote = MOTIVATION_QUOTES[dayOfYear % MOTIVATION_QUOTES.length];

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <Header onNotifyClick={onNotify} />
      
      <div className="px-6 py-8 space-y-8 pb-24">
        <section className="space-y-1">
          <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">
            Good {getTimeOfDay()},<br />{user?.name || 'User'}!
          </h2>
          <p className="text-sm text-gray-400 font-bold">How are you feeling today?</p>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setScreen('mood')}
            className="bg-[#fdf0d5] p-6 rounded-[2.5rem] text-left aspect-square flex flex-col justify-between hover:scale-[1.02] transition-all relative overflow-hidden shadow-sm"
          >
            <div className="z-10">
              <span className="font-bold text-[#1b4332] text-lg leading-tight tracking-tight">Log your<br />daily mood</span>
            </div>
            <div className="z-10 flex items-center text-[#1b4332] text-[10px] font-extrabold mt-2 uppercase tracking-wider">
              Go to logs
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
            </div>
            <div className="absolute -bottom-2 -right-2 w-16 h-16 opacity-5 text-[#1b4332]">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </div>
          </button>

          <button 
            onClick={() => setScreen('progress')}
            className="bg-[#d8f3dc] p-6 rounded-[2.5rem] text-left aspect-square flex flex-col justify-between hover:scale-[1.02] transition-all relative overflow-hidden shadow-sm"
          >
            <div className="z-10">
              <span className="font-bold text-[#1b4332] text-lg leading-tight tracking-tight">Your<br />Progress</span>
            </div>
            <div className="z-10 flex items-center text-[#1b4332] text-[10px] font-extrabold mt-2 uppercase tracking-wider">
              Learn more
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
            </div>
            <div className="absolute -bottom-2 -right-2 w-16 h-16 opacity-5 text-[#1b4332]">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
            </div>
          </button>
        </section>

        <section className="flex justify-between items-center space-x-4">
           <button 
             onClick={() => setScreen('journal')}
             className="flex-1 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm flex items-center space-x-3 text-left hover:bg-gray-50 transition-colors"
           >
              <div className="w-8 h-8 bg-[#fdf0d5] rounded-full flex items-center justify-center">
                 <svg className="w-4 h-4 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              </div>
              <span className="font-bold text-xs text-[#1b4332] uppercase tracking-wide">Journal</span>
           </button>
           <button 
             onClick={() => setScreen('tips')}
             className="flex-1 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm flex items-center space-x-3 text-left hover:bg-gray-50 transition-colors"
           >
              <div className="w-8 h-8 bg-[#d8f3dc] rounded-full flex items-center justify-center">
                 <svg className="w-4 h-4 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="font-bold text-xs text-[#1b4332] uppercase tracking-wide">Stress Tips</span>
           </button>
        </section>

        <section className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm flex items-center justify-between group">
          <div className="space-y-1">
            <h4 className="font-bold text-[#1b4332]">Daily Motivation</h4>
            <p className="text-sm text-gray-600 font-medium italic">"{quote}"</p>
          </div>
          <div className="w-10 h-10 bg-[#d8f3dc] rounded-full flex items-center justify-center flex-shrink-0 ml-4">
            <svg className="w-6 h-6 text-[#1b4332]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,1L9,9L1,12L9,15L12,23L15,15L23,12L15,9L12,1Z"/>
            </svg>
          </div>
        </section>

        <div className="pt-4 text-center">
           <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">Logged in as {user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
