import { useState } from 'react';
import { MobileContainer } from './components/MobileContainer';
import { BottomNav } from './components/BottomNav';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { LogEventScreen } from './components/screens/LogEventScreen';
import { InsightsDashboard } from './components/screens/InsightsDashboard';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { AIAssistantScreen } from './components/screens/AIAssistantScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('onboarding');
  const [isOnboarded, setIsOnboarded] = useState(false);

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    setCurrentScreen('home');
  };

  const handleTabChange = (tab: string) => {
    setCurrentScreen(tab);
  };

  const renderScreen = () => {
    if (!isOnboarded && currentScreen === 'onboarding') {
      return <OnboardingScreen onNext={handleOnboardingComplete} />;
    }

    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'log':
        return <LogEventScreen onBack={() => setCurrentScreen('home')} />;
      case 'ai-assistant':
        return <AIAssistantScreen />;
      case 'insights':
        return <InsightsDashboard />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <MobileContainer>
        <div className="relative h-full bg-card flex flex-col">
          {/* Main content area */}
          <div className="flex-1 overflow-auto">
            {renderScreen()}
          </div>
          
          {/* Show bottom navigation only after onboarding */}
          {isOnboarded && (
            <BottomNav 
              activeTab={currentScreen} 
              onTabChange={handleTabChange} 
            />
          )}
        </div>
      </MobileContainer>
      
      {/* Dark Mode Preview - Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="px-3 py-2 bg-card/95 backdrop-blur-sm text-muted-foreground rounded-md shadow-md text-sm font-medium hover:bg-card hover:text-foreground transition-all border border-border"
        >
          Toggle Dark Mode
        </button>
      </div>
    </div>
  );
}