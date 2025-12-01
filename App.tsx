
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SchoolSettings from './components/SchoolSettings';
import { VieScolaire } from './components/VieScolaire';
import { SerfeModule } from './components/SerfeModule';
import { Messaging } from './components/Messaging';
import { Subscriptions } from './components/SaaS/Subscriptions';
import { Provisioning } from './components/SaaS/Provisioning';
import { Monitoring } from './components/SaaS/Monitoring';
import { StudentsModule } from './components/StudentsModule';
import { ClassesSubjectsModule } from './components/ClassesSubjectsModule';
import { BulletinsModule } from './components/BulletinsModule';
import { ScheduleModule } from './components/ScheduleModule';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Routing State
  const [currentPath, setCurrentPath] = useState('/dashboard');

  useEffect(() => {
    // Simulate initial loading check
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogin = (role: UserRole) => {
    // Simulate fetching user data based on role
    const mockUser: User = {
      id: '123',
      name: role === UserRole.PARENT ? 'M. Kouassi Jean' : 
            role === UserRole.EDUCATEUR ? 'M. Koffi Serge' : 
            role === UserRole.SERFE ? 'Mme. Yacé Laure' :
            role === UserRole.SUPER_ADMIN ? 'Admin SkoolApp' :
            'Mme. Touré Aminata',
      role: role,
      schoolName: role === UserRole.SUPER_ADMIN ? 'SaaS Headquarters' : 'Lycée Professionnel Yopougon'
    };
    setUser(mockUser);
    setCurrentPath('/dashboard'); // Reset path on login
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPath('/dashboard');
  };

  const renderContent = () => {
    switch(currentPath) {
      case '/settings':
        return <SchoolSettings isDarkMode={isDarkMode} />;
      case '/students':
        return <StudentsModule isDarkMode={isDarkMode} />;
      case '/classes':
        return <ClassesSubjectsModule isDarkMode={isDarkMode} />;
      case '/bulletins':
        return <BulletinsModule isDarkMode={isDarkMode} />;
      case '/schedule':
        return <ScheduleModule user={user!} isDarkMode={isDarkMode} />;
      case '/messages':
        return <Messaging user={user!} isDarkMode={isDarkMode} />;
      // Vie Scolaire Routes
      case '/attendance':
        return <VieScolaire view="attendance" isDarkMode={isDarkMode} />;
      case '/discipline':
        return <VieScolaire view="discipline" isDarkMode={isDarkMode} />;
      case '/id-cards':
        return <VieScolaire view="id-cards" isDarkMode={isDarkMode} />;
      // SERFE Routes
      case '/conventions':
        return <SerfeModule view="conventions" isDarkMode={isDarkMode} />;
      case '/partners':
        return <SerfeModule view="partners" isDarkMode={isDarkMode} />;
      case '/tracking':
        return <SerfeModule view="tracking" isDarkMode={isDarkMode} />;
      // SaaS Routes
      case '/subscriptions':
        return <Subscriptions isDarkMode={isDarkMode} />;
      case '/provisioning':
        return <Provisioning isDarkMode={isDarkMode} />;
      case '/monitoring':
        return <Monitoring isDarkMode={isDarkMode} />;
      default:
        // Default route is Dashboard
        return <Dashboard user={user!} isDarkMode={isDarkMode} />;
    }
  };

  if (loading) {
    // Splash screen / Loader
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center animate-pulse mb-6 shadow-2xl shadow-blue-500/50">
           <span className="text-white text-3xl font-bold">S</span>
        </div>
        <div className="h-1 w-32 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-primary animate-[wiggle_1s_ease-in-out_infinite]" style={{ width: '50%' }}></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      isDarkMode={isDarkMode} 
      toggleTheme={toggleTheme}
      currentPath={currentPath}
      onNavigate={setCurrentPath}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;