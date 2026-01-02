
import React, { useState } from 'react';
import { MOOD_DATA } from '../constants';
import { MoodEntry, MoodType, Screen, User } from '../types';
import Header from '../components/Header';
import SuccessPopup from '../components/SuccessPopup';

interface MoodLogScreenProps {
  onSave: (entry: MoodEntry) => void;
  user: User | null;
  setScreen: (screen: Screen) => void;
  onNotify?: () => void;
}

const MoodLogScreen: React.FC<MoodLogScreenProps> = ({ onSave, user, setScreen, onNotify }) => {
  // Local date helper
  const getLocalToday = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = getLocalToday();
  const minDate = user?.joinDate || today;

  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [date, setDate] = useState(today);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    if (selectedMood) {
      onSave({
        id: Date.now().toString(),
        date,
        type: selectedMood,
        timestamp: Date.now(),
      });
      setShowSuccess(true);
      setTimeout(() => setScreen('dashboard'), 1200);
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <SuccessPopup message="Mood Logged!" isVisible={showSuccess} onClose={() => {}} />
      <Header onNotifyClick={onNotify} />
      
      <div className="px-6 py-6 space-y-8 flex-1">
        <header className="space-y-1">
          <h2 className="text-2xl font-bold text-[#1b4332]">How are you?</h2>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Select your mood</p>
        </header>

        <section className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Check-in Date (Local)</label>
            <input
              type="date"
              value={date}
              min={minDate}
              max={today}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-4 bg-white border border-gray-100 rounded-2xl font-bold text-[#1b4332] shadow-sm focus:outline-none focus:ring-1 focus:ring-[#1b4332]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3">
            {MOOD_DATA.map((mood) => (
              <button
                key={mood.type}
                onClick={() => setSelectedMood(mood.type)}
                className={`flex items-center p-5 rounded-3xl border-2 transition-all active:scale-95 ${
                  selectedMood === mood.type 
                  ? 'border-[#1b4332] shadow-md scale-[1.02]' 
                  : 'border-white bg-white hover:border-gray-100'
                }`}
                style={{ backgroundColor: selectedMood === mood.type ? mood.bgColor : 'white' }}
              >
                <span className="text-3xl mr-5">{mood.emoji}</span>
                <span className={`text-lg font-bold ${selectedMood === mood.type ? 'text-[#1b4332]' : 'text-gray-400'}`}>
                  {mood.label}
                </span>
                {selectedMood === mood.type && (
                  <div className="ml-auto bg-[#1b4332] text-white p-1 rounded-full">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="px-6 pb-24 pt-4">
        <button
          onClick={handleSave}
          disabled={!selectedMood}
          className={`w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all uppercase tracking-widest text-sm ${
            selectedMood ? 'bg-[#1b4332] hover:bg-[#2d6a4f]' : 'bg-gray-200 cursor-not-allowed opacity-50'
          }`}
        >
          Save check-in
        </button>
      </div>
    </div>
  );
};

export default MoodLogScreen;
