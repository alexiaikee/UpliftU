
import React, { useState } from 'react';
import { LOGO_SVG } from '../constants';

interface AuthScreenProps {
  onLogin: (name: string, email: string) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(isLogin ? email.split('@')[0] : (name || 'User'), email);
    }
  };

  return (
    <div className="bg-[#fcfdfb] h-full flex flex-col items-center justify-center p-8">
      <div className="w-24 h-24 mb-6">
         {LOGO_SVG}
      </div>
      <h1 className="text-2xl font-bold text-[#1b4332] mb-8" style={{ fontFamily: 'serif' }}>UpliftU</h1>
      
      <div className="w-full bg-[#f1f7f3] p-6 rounded-3xl shadow-sm border border-[#e8f1eb]">
        <h2 className="text-xl font-bold text-[#1b4332] text-center mb-6">{isLogin ? 'Sign In' : 'Sign Up'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="User Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
              required
            />
          )}
          <input
            type="email"
            placeholder="User Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1b4332] text-sm"
            required
          />
          
          <button
            type="submit"
            className="w-full bg-[#1b4332] text-white font-bold py-3 rounded-lg shadow-md mt-4 hover:bg-[#2d6a4f] active:scale-95 transition-all text-sm"
          >
            {isLogin ? "let's get started" : 'let\'s get started'}
          </button>
        </form>
      </div>

      <div className="mt-8">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-[#1b4332] font-semibold text-xs hover:underline flex items-center space-x-1"
        >
          <span>{isLogin ? "Don't have an account?" : "Already a member?"}</span>
          <span className="text-blue-500 font-bold ml-1">{isLogin ? 'Sign up' : 'Sign in'}</span>
        </button>
      </div>
    </div>
  );
};

export default AuthScreen;
