
import React, { useState } from 'react';
import { JournalEntry, Screen } from '../types';
import Header from '../components/Header';
import SuccessPopup from '../components/SuccessPopup';

interface JournalScreenProps {
  journals: JournalEntry[];
  setScreen: (screen: Screen) => void;
  onDelete: (id: string) => void;
  onNotify?: () => void;
}

const JournalScreen: React.FC<JournalScreenProps> = ({ journals, setScreen, onDelete, onNotify }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);

  const filteredJournals = journals.filter(entry => 
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    entry.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    // Stop the event from bubbling
    e.preventDefault();
    e.stopPropagation();
    
    const confirmDelete = window.confirm(
      "Wait! Are you sure you want to move this journal entry to the Bin?"
    );
    
    if (confirmDelete) {
      onDelete(id);
      setShowDeleteSuccess(true);
    }
  };

  const handleSearchClick = () => {
    const input = document.getElementById('journal-search-input');
    input?.focus();
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb] relative">
      <SuccessPopup 
        message="Moved to Recycle Bin" 
        isVisible={showDeleteSuccess} 
        onClose={() => setShowDeleteSuccess(false)} 
      />
      
      <Header onNotifyClick={onNotify} />
      
      <div className="px-6 py-6 space-y-6 pb-32">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#1b4332]">Journal</h2>
          <button 
            onClick={() => setScreen('journal_editor')}
            className="w-10 h-10 bg-[#1b4332] text-white rounded-full flex items-center justify-center hover:bg-[#2d6a4f] shadow-md transition-all active:scale-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Search Bar with dedicated Search Button */}
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <input
              id="journal-search-input"
              type="text"
              placeholder="Search your journals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            />
            <svg className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button 
            onClick={handleSearchClick}
            className="bg-[#d8f3dc] text-[#1b4332] font-bold px-4 py-3 rounded-2xl shadow-sm hover:bg-[#c4e9ca] transition-colors"
          >
            Search
          </button>
        </div>

        {filteredJournals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-30">
            <svg className="w-20 h-20 mb-4 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <p className="font-bold text-[#1b4332]">
              {searchTerm ? "No matching entries" : "Start writing your journey"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJournals.map((entry) => (
              <div key={entry.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-3 relative transition-all hover:border-[#1b4332]/20">
                <div className="flex justify-between items-start pr-8">
                  <h3 className="font-bold text-lg text-[#1b4332] leading-tight flex-1 line-clamp-1">{entry.title || 'Untitled Reflection'}</h3>
                  <span className="text-[10px] font-bold text-gray-300 uppercase ml-4 whitespace-nowrap">{new Date(entry.date).toLocaleDateString('default', { day: 'numeric', month: 'short' })}</span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed italic">
                  "{entry.content}"
                </p>
                
                {/* Robust Delete Button */}
                <button 
                  type="button"
                  onClick={(e) => handleDelete(entry.id, e)}
                  className="absolute top-6 right-6 text-gray-300 hover:text-red-500 transition-colors p-2 active:scale-125 z-10"
                  aria-label="Delete Entry"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recycle Bin Button - Bottom Right */}
      <button 
        onClick={() => setScreen('bin')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#1b4332] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#2d6a4f] transition-all z-40 active:scale-90"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default JournalScreen;
