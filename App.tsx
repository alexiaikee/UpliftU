
import React, { useState, useEffect } from 'react';
import { Screen, User, MoodEntry, JournalEntry } from './types';
import SplashScreen from './screens/SplashScreen';
import AuthScreen from './screens/AuthScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import IntroVideoScreen from './screens/IntroVideoScreen';
import DashboardScreen from './screens/DashboardScreen';
import JournalScreen from './screens/JournalScreen';
import JournalEditorScreen from './screens/JournalEditorScreen';
import CalendarScreen from './screens/CalendarScreen';
import ProgressScreen from './screens/ProgressScreen';
import ProfileScreen from './screens/ProfileScreen';
import TipsScreen from './screens/TipsScreen';
import NotificationScreen from './screens/NotificationScreen';
import BinScreen from './screens/BinScreen';
import BottomNav from './components/BottomNav';
import MoodLogScreen from './screens/MoodLogScreen';

// Helper to get local YYYY-MM-DD string
const getLocalToday = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [deletedJournals, setDeletedJournals] = useState<JournalEntry[]>([]);
  const [notificationSettings, setNotificationSettings] = useState({
    mood: true,
    journal: false,
    tips: true
  });
  const [isFirstTime, setIsFirstTime] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('upliftu_user');
    const storedMoods = localStorage.getItem('upliftu_moods');
    const storedJournals = localStorage.getItem('upliftu_journals');
    const storedDeleted = localStorage.getItem('upliftu_deleted_journals');
    const storedOnboarding = localStorage.getItem('upliftu_onboarding_done');
    const storedNotifications = localStorage.getItem('upliftu_notifications');

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedMoods) setMoods(JSON.parse(storedMoods));
    if (storedJournals) setJournals(JSON.parse(storedJournals));
    if (storedDeleted) setDeletedJournals(JSON.parse(storedDeleted));
    if (storedOnboarding) setIsFirstTime(false);
    if (storedNotifications) setNotificationSettings(JSON.parse(storedNotifications));

    // Persistence Check: If user exists, skip auth/intro after splash
    const timer = setTimeout(() => {
      if (storedUser) {
        setCurrentScreen('dashboard');
      } else {
        setCurrentScreen('auth');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (name: string, email: string) => {
    const today = getLocalToday();
    const newUser: User = { 
      name, 
      email, 
      university: 'University Name', 
      joinDate: today 
    };
    setUser(newUser);
    localStorage.setItem('upliftu_user', JSON.stringify(newUser));
    
    // Only show intro to truly new users
    if (isFirstTime) {
      setCurrentScreen('intro');
    } else {
      setCurrentScreen('dashboard');
    }
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('upliftu_user', JSON.stringify(updatedUser));
  };

  const handleUpdateNotifications = (settings: typeof notificationSettings) => {
    setNotificationSettings(settings);
    localStorage.setItem('upliftu_notifications', JSON.stringify(settings));
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setIsFirstTime(true);
    setCurrentScreen('auth');
  };

  const saveMood = (entry: MoodEntry) => {
    const filteredMoods = moods.filter(m => m.date !== entry.date);
    const updatedMoods = [entry, ...filteredMoods];
    setMoods(updatedMoods);
    localStorage.setItem('upliftu_moods', JSON.stringify(updatedMoods));
  };

  const saveJournal = (entry: JournalEntry) => {
    const updatedJournals = [entry, ...journals];
    setJournals(updatedJournals);
    localStorage.setItem('upliftu_journals', JSON.stringify(updatedJournals));
  };

  const deleteJournal = (id: string) => {
    const journalToDelete = journals.find(j => j.id === id);
    if (!journalToDelete) return;
    const updatedJournals = journals.filter(j => j.id !== id);
    const updatedDeleted = [journalToDelete, ...deletedJournals];
    setJournals(updatedJournals);
    setDeletedJournals(updatedDeleted);
    localStorage.setItem('upliftu_journals', JSON.stringify(updatedJournals));
    localStorage.setItem('upliftu_deleted_journals', JSON.stringify(updatedDeleted));
  };

  const restoreJournal = (id: string) => {
    const journalToRestore = deletedJournals.find(j => j.id === id);
    if (!journalToRestore) return;
    const updatedDeleted = deletedJournals.filter(j => j.id !== id);
    const updatedJournals = [journalToRestore, ...journals];
    setDeletedJournals(updatedDeleted);
    setJournals(updatedJournals);
    localStorage.setItem('upliftu_deleted_journals', JSON.stringify(updatedDeleted));
    localStorage.setItem('upliftu_journals', JSON.stringify(updatedJournals));
  };

  const clearBin = () => {
    setDeletedJournals([]);
    localStorage.setItem('upliftu_deleted_journals', JSON.stringify([]));
  };

  const renderScreen = () => {
    const headerNotify = () => setCurrentScreen('notifications');

    switch (currentScreen) {
      case 'splash': return <SplashScreen onStart={() => {
        if (user) setCurrentScreen('dashboard');
        else setCurrentScreen('auth');
      }} />;
      case 'auth': return <AuthScreen onLogin={handleLogin} />;
      case 'onboarding': return <OnboardingScreen onComplete={() => { 
        setIsFirstTime(false); 
        localStorage.setItem('upliftu_onboarding_done', 'true'); 
        setCurrentScreen('dashboard'); 
      }} />;
      case 'intro': return <IntroVideoScreen onComplete={() => { 
        setIsFirstTime(false); 
        localStorage.setItem('upliftu_onboarding_done', 'true'); 
        setCurrentScreen('dashboard'); 
      }} />;
      case 'dashboard': return <DashboardScreen user={user} setScreen={setCurrentScreen} moods={moods} onNotify={headerNotify} />;
      case 'progress': return <ProgressScreen moods={moods} journals={journals} onNotify={headerNotify} />;
      case 'journal': return <JournalScreen journals={journals} setScreen={setCurrentScreen} onDelete={deleteJournal} onNotify={headerNotify} />;
      case 'journal_editor': return <JournalEditorScreen onSave={saveJournal} setScreen={setCurrentScreen} onNotify={headerNotify} />;
      case 'calendar': return <CalendarScreen moods={moods} journals={journals} user={user} onSaveMood={saveMood} onNotify={headerNotify} />;
      case 'profile': return <ProfileScreen user={user} onUpdate={handleUpdateProfile} onLogout={handleLogout} onNotify={headerNotify} />;
      case 'tips': return <TipsScreen setScreen={setCurrentScreen} onNotify={headerNotify} />;
      case 'mood': return <MoodLogScreen onSave={saveMood} user={user} setScreen={setCurrentScreen} onNotify={headerNotify} />;
      case 'notifications': return (
        <NotificationScreen 
          settings={notificationSettings} 
          onSave={handleUpdateNotifications} 
          setScreen={setCurrentScreen} 
        />
      );
      case 'bin': return (
        <BinScreen 
          deletedJournals={deletedJournals} 
          onRestore={restoreJournal} 
          onClearAll={clearBin} 
          setScreen={setCurrentScreen} 
        />
      );
      default: return <DashboardScreen user={user} setScreen={setCurrentScreen} moods={moods} onNotify={headerNotify} />;
    }
  };

  const showNav = !['splash', 'auth', 'onboarding', 'intro'].includes(currentScreen);

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto bg-[#fcfdfb] shadow-2xl relative overflow-hidden">
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        {renderScreen()}
      </main>
      {showNav && <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />}
    </div>
  );
};

export default App;
