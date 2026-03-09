import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { useUccoinsTracker } from './hooks/useUccoinsTracker';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CurrentAffairsPage from './pages/CurrentAffairsPage';
import SSBPreparationPage from './pages/SSBPreparationPage';
import QuizPage from './pages/QuizPage';
import AdminPanel from './pages/AdminPanel';
import DefenseNewsPage from './pages/DefenseNewsPage';
import AboutUsPage from './pages/AboutUsPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AspirantLoginPage from './pages/AspirantLoginPage';
import ReviewsPage from './pages/ReviewsPage';
import CustomerSupportPage from './pages/CustomerSupportPage';
import UccoinsDashboardPage from './pages/UccoinsDashboardPage';
import ProfilePage from './pages/ProfilePage';
import PYQsPage from './pages/PYQsPage';
import ProfileSetupDialog from './components/ProfileSetupDialog';
import { useState } from 'react';

export type PageType = 'home' | 'current-affairs' | 'defense-news' | 'ssb' | 'quiz' | 'admin' | 'about' | 'admin-login' | 'aspirant-login' | 'reviews' | 'support' | 'uccoins' | 'profile' | 'pyqs';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  // Initialize Uccoins tracker
  useUccoinsTracker();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col bg-background">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        
        <main className="flex-1">
          {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
          {currentPage === 'current-affairs' && <CurrentAffairsPage />}
          {currentPage === 'defense-news' && <DefenseNewsPage />}
          {currentPage === 'ssb' && <SSBPreparationPage />}
          {currentPage === 'quiz' && <QuizPage />}
          {currentPage === 'admin' && <AdminPanel />}
          {currentPage === 'about' && <AboutUsPage />}
          {currentPage === 'admin-login' && <AdminLoginPage onNavigate={setCurrentPage} />}
          {currentPage === 'aspirant-login' && <AspirantLoginPage onNavigate={setCurrentPage} />}
          {currentPage === 'reviews' && <ReviewsPage />}
          {currentPage === 'support' && <CustomerSupportPage />}
          {currentPage === 'uccoins' && <UccoinsDashboardPage />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'pyqs' && <PYQsPage />}
        </main>

        <Footer onNavigate={setCurrentPage} />
        
        {showProfileSetup && <ProfileSetupDialog />}
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
