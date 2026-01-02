
import React, { useState } from 'react';
import { User } from '../types';
import Header from '../components/Header';
import SuccessPopup from '../components/SuccessPopup';

interface ProfileScreenProps {
  user: User | null;
  onUpdate: (user: User) => void;
  onLogout: () => void;
  onNotify?: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onUpdate, onLogout, onNotify }) => {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [uni, setUni] = useState(user?.university || '');
  const [showPopup, setShowPopup] = useState(false);

  // Fix: Ensure joinDate is preserved by spreading the existing user object
  const handleUpdate = () => {
    if (user) {
      onUpdate({ 
        ...user,
        name, 
        email, 
        university: uni 
      });
      setShowPopup(true);
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#fcfdfb]">
      <SuccessPopup message="Profile Updated" isVisible={showPopup} onClose={() => setShowPopup(false)} />
      <Header onNotifyClick={onNotify} />
      <div className="px-6 py-8 space-y-8 pb-24 text-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-24 h-24 bg-[#d8f3dc] rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
            <svg className="w-16 h-16 text-[#1b4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-[#1b4332]">{user?.name}</h2>
        </div>

        <div className="space-y-4 text-left">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
            <input 
              value={name} 
              onChange={e => setName(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
            <input 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">University</label>
            <input 
              value={uni} 
              onChange={e => setUni(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            />
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <button 
            onClick={handleUpdate}
            className="w-full bg-[#1b4332] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#2d6a4f] active:scale-95 transition-all"
          >
            Save Changes
          </button>
          <button 
            onClick={onLogout}
            className="w-full text-red-400 font-bold py-2 text-sm uppercase tracking-widest hover:text-red-600"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
