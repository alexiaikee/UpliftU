
import React, { useState } from 'react';
import { JournalEntry, Screen } from '../types';
import Header from '../components/Header';
import SuccessPopup from '../components/SuccessPopup';

interface JournalEditorScreenProps {
  onSave: (entry: JournalEntry) => void;
  setScreen: (screen: Screen) => void;
  onNotify?: () => void;
}

const JournalEditorScreen: React.FC<JournalEditorScreenProps> = ({ onSave, setScreen, onNotify }) => {
  // Helper to get local YYYY-MM-DD string
  const getLocalToday = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState(getLocalToday());
  const [showPopup, setShowPopup] = useState(false);

  const handleSave = () => {
    if (content.trim()) {
      onSave({
        id: Date.now().toString(),
        date,
        title: title.trim() || 'Untitled Reflection',
        content: content.trim(),
        timestamp: Date.now(),
      });
      setShowPopup(true);
      setTimeout(() => setScreen('journal'), 1200);
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <SuccessPopup message="Reflection Saved" isVisible={showPopup} onClose={() => {}} />
      <Header onNotifyClick={onNotify} />
      <div className="px-6 py-6 space-y-6 flex-1 flex flex-col">
        <div className="flex justify-between items-center">
          <button onClick={() => setScreen('journal')} className="text-[#1b4332] font-bold text-sm flex items-center">
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back
          </button>
          <button 
            onClick={handleSave}
            disabled={!content.trim()}
            className="text-[#1b4332] font-bold text-sm bg-[#d8f3dc] px-6 py-2 rounded-full disabled:opacity-30 shadow-sm active:scale-95 transition-all"
          >
            Save
          </button>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Entry Title"
          className="w-full text-2xl font-bold bg-transparent border-none focus:outline-none placeholder-gray-300 text-[#1b4332]"
        />

        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
          {new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your thoughts..."
          className="w-full flex-1 bg-transparent border-none focus:outline-none resize-none text-gray-700 leading-loose text-lg"
        />
      </div>
    </div>
  );
};

export default JournalEditorScreen;
