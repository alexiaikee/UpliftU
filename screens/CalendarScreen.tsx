
import React, { useState } from 'react';
import { MoodEntry, JournalEntry, MoodType, User } from '../types';
import { MOOD_DATA } from '../constants';
import Header from '../components/Header';

interface CalendarScreenProps {
  moods: MoodEntry[];
  journals: JournalEntry[];
  user: User | null;
  onSaveMood: (entry: MoodEntry) => void;
  onNotify?: () => void;
}

const CalendarScreen: React.FC<CalendarScreenProps> = ({ moods, journals, user, onSaveMood, onNotify }) => {
  // Robust local date helper
  const getLocalToday = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = getLocalToday();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const joinDateStr = user?.joinDate || todayStr;

  const handleMoodSelect = (type: MoodType) => {
    // Prevent logging for dates before join date or after today
    if (selectedDate < joinDateStr || selectedDate > todayStr) {
      alert("Check-ins are only available from your join date up to today.");
      return;
    }
    
    onSaveMood({
      id: Date.now().toString(),
      date: selectedDate,
      type,
      timestamp: Date.now()
    });
  };

  const getMoodForDate = (date: string) => moods.find(m => m.date === date);

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <Header onNotifyClick={onNotify} />
      <div className="px-6 py-6 space-y-8 pb-24">
        <section className="space-y-4">
          <h3 className="font-bold text-[#1b4332] text-sm uppercase tracking-widest text-center">Mood Check-in</h3>
          <div className="flex justify-around bg-white p-4 rounded-3xl border border-gray-100 shadow-sm mx-2">
            {MOOD_DATA.map(m => {
              const currentMood = getMoodForDate(selectedDate);
              const isLogged = currentMood?.type === m.type;
              return (
                <button 
                  key={m.type}
                  onClick={() => handleMoodSelect(m.type)}
                  className={`flex flex-col items-center p-2 rounded-2xl transition-all hover:scale-110 ${isLogged ? 'scale-110 opacity-100' : 'opacity-60'}`}
                  style={{ backgroundColor: isLogged ? m.bgColor : 'transparent' }}
                >
                  <span className="text-3xl">{m.emoji}</span>
                  <span className="text-[9px] font-extrabold text-[#1b4332] uppercase mt-1">{m.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center px-4">
            <h3 className="font-bold text-[#1b4332] text-lg">{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
            <div className="flex space-x-2">
               <button onClick={() => setCurrentMonth(new Date(year, month-1))} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg></button>
               <button onClick={() => setCurrentMonth(new Date(year, month+1))} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-2">
            {['S','M','T','W','T','F','S'].map(d => <div key={d} className="text-center text-[11px] font-bold text-gray-300">{d}</div>)}
            {Array(firstDay).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const d = i + 1;
              const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
              const mood = getMoodForDate(dateStr);
              const isSelected = selectedDate === dateStr;
              const isToday = todayStr === dateStr;
              const moodInfo = mood ? MOOD_DATA.find(m => m.type === mood.type) : null;
              const isAfterToday = dateStr > todayStr;
              const isBeforeJoin = dateStr < joinDateStr;

              return (
                <button 
                  key={d} 
                  disabled={isAfterToday}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`h-11 flex flex-col items-center justify-center rounded-xl relative transition-all ${
                    isSelected ? 'shadow-md border-2 border-[#1b4332]' : 'text-gray-500 hover:bg-gray-50'
                  } ${isAfterToday ? 'opacity-20 cursor-not-allowed' : ''} ${isToday ? 'ring-2 ring-offset-2 ring-gray-100' : ''}`}
                  style={{ backgroundColor: moodInfo ? moodInfo.bgColor : 'transparent' }}
                >
                  <span className={`text-sm font-bold z-10 ${isSelected ? 'text-[#1b4332]' : 'text-gray-600'}`}>{d}</span>
                  {isSelected && <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#1b4332]" />}
                  {isToday && !isSelected && <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#1b4332]" title="Today" />}
                  {isBeforeJoin && !mood && <div className="absolute bottom-1 w-0.5 h-0.5 rounded-full bg-gray-200" />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white border border-gray-100 p-6 rounded-[2rem] text-center shadow-sm">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status for</p>
           <h4 className="font-bold text-[#1b4332] text-lg">
             {new Date(selectedDate).toLocaleDateString('default', { day: 'numeric', month: 'long' })}
           </h4>
           {selectedDate < joinDateStr && (
             <p className="text-[10px] text-red-400 font-bold uppercase mt-2">Locked: Joined {new Date(joinDateStr).toLocaleDateString()}</p>
           )}
           {selectedDate === todayStr && (
             <p className="text-[10px] text-[#1b4332] font-bold uppercase mt-2">✨ Today's Check-in</p>
           )}
        </section>
      </div>
    </div>
  );
};

export default CalendarScreen;
