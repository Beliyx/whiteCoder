import React, { useState } from 'react';
import { ScreenState, Language, Doctor } from './types';
import { TRANSLATIONS } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import MainMenu from './components/MainMenu';
import Keypad from './components/Keypad';
import DoctorSelection from './components/DoctorSelection';
import SuccessScreen from './components/SuccessScreen';

function App() {
  const [lang, setLang] = useState<Language>('RU');
  const [screen, setScreen] = useState<ScreenState>('HOME');
  const [iin, setIin] = useState<string>('');
  
  const t = TRANSLATIONS[lang];

  const handleMenuSelect = (option: 'appointment' | 'find' | 'services') => {
    if (option === 'appointment') {
      setScreen('IIN_INPUT');
    } else {
      console.log('Selected:', option);
    }
  };

  const handleIinComplete = (value: string) => {
    setIin(value);
    setScreen('DOCTOR_SELECTION');
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setScreen('SUCCESS');
  };

  const goHome = () => {
    setScreen('HOME');
    setIin('');
  };

  const renderContent = () => {
    switch (screen) {
      case 'HOME':
        return <MainMenu t={t} onSelect={handleMenuSelect} />;
      
      case 'IIN_INPUT':
        return (
          <Keypad 
            t={t} 
            onBack={goHome} 
            onComplete={handleIinComplete} 
          />
        );
      
      case 'DOCTOR_SELECTION':
        return (
          <DoctorSelection 
            t={t} 
            lang={lang}
            onBack={() => setScreen('IIN_INPUT')} 
            onSelect={handleDoctorSelect} 
          />
        );
      
      case 'SUCCESS':
        return <SuccessScreen t={t} onHome={goHome} />;
        
      default:
        return <MainMenu t={t} onSelect={handleMenuSelect} />;
    }
  };

  // Layout Logic
  const isHome = screen === 'HOME';
  const isSuccess = screen === 'SUCCESS';

  return (
    <div className="relative w-full h-screen bg-slate-100 flex flex-col overflow-hidden font-sans select-none">
      {/* Absolute Header - Always on top */}
      <Header lang={lang} setLang={setLang} />

      {/* Hero Section - Dynamic Height */}
      {/* Top 45% on Home, 25% on inner screens to give more space to content. Hidden on Success. */}
      {!isSuccess && (
        <div 
          className={`relative w-full transition-all duration-500 ease-in-out ${
            isHome ? 'h-[45%]' : 'h-[25%]'
          } flex-none bg-slate-900`}
        >
          <Hero t={t} compact={!isHome} />
        </div>
      )}

      {/* Content Section - Fills remaining space */}
      <main className={`flex-1 relative w-full overflow-hidden bg-slate-50 ${isSuccess ? 'h-full' : ''}`}>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;