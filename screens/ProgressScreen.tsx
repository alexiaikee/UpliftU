
import React from 'react';
import { MoodEntry, JournalEntry } from '../types';
import Header from '../components/Header';
import { MOOD_DATA } from '../constants';

interface ProgressScreenProps {
  moods: MoodEntry[];
  journals: JournalEntry[];
  onNotify?: () => void;
}

const ProgressScreen: React.FC<ProgressScreenProps> = ({ moods, journals, onNotify }) => {
  // Helper to get local YYYY-MM-DD string
  const getLocalTodayDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const today = new Date();
  
  // Start of current week (Sunday) based on local time
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0,0,0,0);

  const weeklyData = days.map((day, index) => {
    const targetDate = new Date(startOfWeek);
    targetDate.setDate(startOfWeek.getDate() + index);
    
    const y = targetDate.getFullYear();
    const m = String(targetDate.getMonth() + 1).padStart(2, '0');
    const d = String(targetDate.getDate()).padStart(2, '0');
    const targetDateStr = `${y}-${m}-${d}`;
    
    const entryOnDay = moods.find(mood => mood.date === targetDateStr);
    return { day, hasEntry: !!entryOnDay };
  });

  const totalMoods = moods.length;

  // Calculate Stats for Milestones
  const weeklyMoods = moods.filter(m => new Date(m.date) >= startOfWeek);
  const weeklyHappyCount = weeklyMoods.filter(m => m.type === 'happy').length;
  
  const weeklyJournalCount = journals.filter(j => {
    const journalDate = new Date(j.date);
    return journalDate >= startOfWeek;
  }).length;

  // Stress Checks: Count entries that are anxious, angry, tired, or sad
  const stressCheckCount = moods.filter(m => 
    ['anxious', 'angry', 'tired', 'sad'].includes(m.type)
  ).length;

  // Mood Distribution for Chart
  const moodCounts = moods.reduce((acc, m) => {
    acc[m.type] = (acc[m.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getPercent = (type: string) => {
    if (totalMoods === 0) return 0;
    return Math.round(((moodCounts[type] || 0) / totalMoods) * 100);
  };

  const happyPercent = getPercent('happy');
  const calmPercent = getPercent('calm');
  const otherPercent = Math.max(0, 100 - happyPercent - calmPercent);

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <Header onNotifyClick={onNotify} />
      <div className="px-6 py-8 space-y-8 pb-24">
        <header className="space-y-1">
          <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">Weekly Mood Trend</h2>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Linked to your calendar</p>
        </header>
        
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex justify-between items-end h-36 px-2">
            {weeklyData.map((data, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 flex-1">
                <div className="w-4 bg-gray-50 rounded-full h-full relative flex items-end overflow-hidden">
                  <div 
                    className={`w-full bg-[#1b4332] rounded-full transition-all duration-1000 ${data.hasEntry ? 'opacity-100' : 'opacity-10'}`} 
                    style={{ height: data.hasEntry ? '100%' : '10%' }} 
                  />
                </div>
                <span className="text-[10px] text-gray-400 font-bold">{data.day}</span>
              </div>
            ))}
          </div>
          <div className={`${totalMoods > 0 ? 'bg-[#d8f3dc]' : 'bg-gray-50'} py-2 px-4 rounded-full text-center transition-colors`}>
             <span className="text-[10px] font-extrabold text-[#1b4332] uppercase tracking-widest">
               {totalMoods > 0 ? `${totalMoods} check-ins recorded` : 'Log your mood to see trends'}
             </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Consistency Circle */}
          <div className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-around space-x-4">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#f1f5f9" strokeWidth="4" />
                <circle 
                  cx="18" cy="18" r="16" fill="none" 
                  stroke="#1b4332" strokeWidth="4" 
                  strokeDasharray={`${happyPercent + calmPercent} 100`} strokeLinecap="round" 
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Consistency</span>
                <span className="text-sm font-bold text-[#1b4332]">{totalMoods}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-[#FFD93D]"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Happy: {happyPercent}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-[#B7E4C7]"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Calm: {calmPercent}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Other: {otherPercent}%</span>
              </div>
            </div>
          </div>

          {/* Milestones Section */}
          <div className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
             <h4 className="font-extrabold text-[#1b4332] text-[10px] uppercase tracking-[0.2em] text-center">Your Milestones</h4>
             <div className="space-y-4">
               {[
                 { label: 'Happy Days (This Week)', count: weeklyHappyCount, target: 7, color: 'bg-[#FFD93D]' },
                 { label: 'Weekly Journaling', count: weeklyJournalCount, target: 7, color: 'bg-blue-400' },
                 { label: 'Stress Checks Logged', count: stressCheckCount, target: 20, color: 'bg-orange-400' },
               ].map((stat, i) => (
                 <div key={i} className="space-y-1.5">
                   <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                     <span>{stat.label}</span>
                     <span className="text-[#1b4332]">{stat.count}/{stat.target}</span>
                   </div>
                   <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
                     <div 
                       className={`${stat.color} h-full rounded-full transition-all duration-1000`} 
                       style={{ width: `${Math.min((stat.count/stat.target)*100, 100)}%` }} 
                     />
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
        
        <div className="text-center pb-8 opacity-40">
           <p className="text-[10px] font-bold text-[#1b4332] uppercase tracking-[0.3em]">linked to local system time</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressScreen;
