
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { Screen } from '../types';
import SuccessPopup from '../components/SuccessPopup';

interface NotificationScreenProps {
  settings: {
    mood: boolean;
    journal: boolean;
    tips: boolean;
  };
  onSave: (settings: { mood: boolean; journal: boolean; tips: boolean }) => void;
  setScreen: (screen: Screen) => void;
}

const NotificationScreen: React.FC<NotificationScreenProps> = ({ settings, onSave, setScreen }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [showPopup, setShowPopup] = useState(false);

  // Keep local settings in sync if props change (though typically not needed if lifting state)
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const toggle = (key: keyof typeof localSettings) => {
    setLocalSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveClick = () => {
    onSave(localSettings);
    setShowPopup(true);
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <SuccessPopup message="Preferences Saved" isVisible={showPopup} onClose={() => setShowPopup(false)} />
      <header className="px-6 py-6 bg-white border-b border-gray-50">
        <button 
          onClick={() => setScreen('dashboard')} 
          className="text-[#1b4332] font-bold text-sm flex items-center mb-6"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </button>
        <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">Notifications</h2>
        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Manage Reminders</p>
      </header>

      <div className="px-6 py-8 space-y-6">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-[#fdf0d5] rounded-full flex items-center justify-center">
                 <svg className="w-5 h-5 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[#1b4332]">Mood Log Reminder</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Daily at 8:00 PM</span>
              </div>
            </div>
            <button 
              onClick={() => toggle('mood')}
              className={`w-12 h-6 rounded-full transition-colors relative ${localSettings.mood ? 'bg-[#1b4332]' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localSettings.mood ? 'right-1' : 'left-1'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-[#d8f3dc] rounded-full flex items-center justify-center">
                 <svg className="w-5 h-5 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[#1b4332]">Journal Reminder</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Weekly Reflection</span>
              </div>
            </div>
            <button 
              onClick={() => toggle('journal')}
              className={`w-12 h-6 rounded-full transition-colors relative ${localSettings.journal ? 'bg-[#1b4332]' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localSettings.journal ? 'right-1' : 'left-1'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                 <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[#1b4332]">Stress Tips</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">New Tips Alerts</span>
              </div>
            </div>
            <button 
              onClick={() => toggle('tips')}
              className={`w-12 h-6 rounded-full transition-colors relative ${localSettings.tips ? 'bg-[#1b4332]' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localSettings.tips ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        </div>

        <div className="text-center pt-8">
           <button 
             onClick={handleSaveClick}
             className="w-full bg-[#1b4332] text-white font-bold py-4 rounded-2xl shadow-lg uppercase tracking-widest text-sm active:scale-95 transition-all"
           >
             Save Changes
           </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationScreen;
