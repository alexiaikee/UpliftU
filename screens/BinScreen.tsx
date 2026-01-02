
import React, { useState } from 'react';
import { JournalEntry, Screen } from '../types';
import Header from '../components/Header';
import SuccessPopup from '../components/SuccessPopup';

interface BinScreenProps {
  deletedJournals: JournalEntry[];
  onRestore: (id: string) => void;
  onClearAll: () => void;
  setScreen: (screen: Screen) => void;
}

const BinScreen: React.FC<BinScreenProps> = ({ deletedJournals, onRestore, onClearAll, setScreen }) => {
  const [popup, setPopup] = useState('');

  const handleRestore = (id: string) => {
    onRestore(id);
    setPopup('Journal Restored');
  };

  const handleClear = () => {
    if (window.confirm("Permanently delete all items in the Bin? This cannot be undone.")) {
      onClearAll();
      setPopup('Bin Cleared');
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <SuccessPopup message={popup} isVisible={!!popup} onClose={() => setPopup('')} />
      
      <header className="px-6 py-6 bg-white border-b border-gray-50">
        <button 
          onClick={() => setScreen('journal')} 
          className="text-[#1b4332] font-bold text-sm flex items-center mb-6"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Journal
        </button>
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-[#1b4332] tracking-tight">Recycle Bin</h2>
            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Deleted Entries</p>
          </div>
          {deletedJournals.length > 0 && (
            <button 
              onClick={handleClear}
              className="text-red-500 text-xs font-bold uppercase tracking-widest hover:underline"
            >
              Clear All
            </button>
          )}
        </div>
      </header>

      <div className="px-6 py-8 space-y-6 flex-1">
        {deletedJournals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-30">
            <svg className="w-20 h-20 mb-4 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <p className="font-bold text-[#1b4332]">Bin is empty</p>
          </div>
        ) : (
          <div className="space-y-4">
            {deletedJournals.map((entry) => (
              <div key={entry.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-3 relative group">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg text-gray-400 leading-tight flex-1 line-clamp-1">{entry.title}</h3>
                  <span className="text-[10px] font-bold text-gray-300 uppercase ml-4">{new Date(entry.date).toLocaleDateString('default', { day: 'numeric', month: 'short' })}</span>
                </div>
                <div className="flex justify-between items-center">
                   <p className="text-xs text-gray-300 line-clamp-2 italic">"{entry.content.substring(0, 50)}..."</p>
                   <button 
                    onClick={() => handleRestore(entry.id)}
                    className="bg-[#d8f3dc] text-[#1b4332] text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest hover:bg-[#c4e9ca]"
                   >
                     Restore
                   </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BinScreen;
