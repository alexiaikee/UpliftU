
import { MoodType } from './types';
import React from 'react';

export const COLORS = {
  primary: '#1b4332',      // Dark Forest Green
  secondary: '#2d6a4f',    // Mid Green
  accent: '#d8f3dc',       // Light Mint
  cardPeach: '#fff3e0',    // Peach for Stress Tips
  background: '#fcfdfb',   // Cream White
  text: '#1b4332',
  muted: '#95a5a6'
};

export const MOTIVATION_QUOTES = [
  "Believe you can and you're halfway there.",
  "Your struggle is your strength.",
  "One day at a time, one step at a time.",
  "Difficult roads often lead to beautiful destinations.",
  "You don't have to be perfect to be amazing.",
  "Rest is not a waste of time. It's an investment in your well-being.",
  "Small progress is still progress."
];

export const MOOD_DATA: { type: MoodType; emoji: string; label: string; color: string; bgColor: string }[] = [
  { type: 'happy', emoji: '😊', label: 'Happy', color: '#1b4332', bgColor: '#FFD93D' },
  { type: 'calm', emoji: '😌', label: 'Calm', color: '#1b4332', bgColor: '#B7E4C7' },
  { type: 'anxious', emoji: '😟', label: 'Anxious', color: '#1b4332', bgColor: '#FFB347' },
  { type: 'angry', emoji: '😡', label: 'Angry', color: '#1b4332', bgColor: '#FFADAD' },
  { type: 'tired', emoji: '😴', label: 'Tired', color: '#1b4332', bgColor: '#A2D2FF' },
  { type: 'sad', emoji: '😢', label: 'Sad', color: '#1b4332', bgColor: '#BDB2FF' },
];

export const WELLBEING_TIPS = [
  {
    title: "Short Breathing Tips",
    items: [
      "1. Take a slow inhale for 4 seconds and exhale for 4 seconds.",
      "2. Relax your shoulders and take one deep breath.",
      "3. Close your eyes for 5 seconds and breathe slowly.",
      "4. Try the \"box breathing\": Inhale 4s -> hold 4s -> exhale 4s -> hold 4s."
    ],
    color: "bg-[#fff3e0]"
  },
  {
    title: "Quick Reset Tips",
    items: [
      "Drink a glass of water.",
      "Stand up and stretch your back for 10 seconds.",
      "Take a 1-minute walk or look away from your screen.",
      "Relax your jaw – unclench and breathe.",
      "Put your phone down and do nothing for 30 seconds."
    ],
    color: "bg-[#fff3e0]"
  },
  {
    title: "Study Stress Tips",
    items: [
      "Break your work into a 10-minute mini task.",
      "Write down the first step – then do only that step.",
      "Stop scrolling; take a short breathing break.",
      "Reorganize your desk for 30 seconds.",
      "Look away from your laptop every 20 minutes."
    ],
    color: "bg-[#fff3e0]"
  },
  {
    title: "Evening Calm Tips",
    items: [
      "Stretch your neck slowly before bed.",
      "Put your phone away and breathe deeply.",
      "Write one sentence about how your day went.",
      "Think of one thing you're grateful for today."
    ],
    color: "bg-[#fff3e0]"
  }
];

export const LOGO_SVG = (
  <svg className="w-full h-full text-[#2d6a4f]" viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 50 C30 50, 20 35, 30 20 C40 35, 45 45, 50 50 Z" />
    <path d="M50 50 C70 50, 80 35, 70 20 C60 35, 55 45, 50 50 Z" />
    <path d="M50 50 C50 30, 40 10, 50 5 C60 10, 50 30, 50 50 Z" />
    <circle cx="50" cy="55" r="5" fill="#1b4332" />
    <path d="M50 60 L50 70 M45 70 L55 70" stroke="#1b4332" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
