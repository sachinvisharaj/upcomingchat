import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetCallerUserRole, useGetCoinBalance } from '../hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, X, Shield, UserCircle, Star, MessageCircle, Coins, User, LogOut, FileText, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { PageType } from '../App';
import { UserRole } from '../backend';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: PageType) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { clear, identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: userRole } = useGetCallerUserRole();
  const { data: coinBalance } = useGetCoinBalance();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const isAdmin = userRole === UserRole.admin;
  const isSubAdmin = userRole === ('subAdmin' as UserRole);
  const hasAdminAccess = isAdmin || isSubAdmin;

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    onNavigate('home');
  };

  const getProfilePicUrl = (): string | undefined => {
    if (userProfile?.profilePic) {
      return userProfile.profilePic.getDirectURL();
    }
    return undefined;
  };

  const handleApplyForNDA = () => {
    window.open('https://upsc.gov.in/examinations/National%20Defence%20Academy%20and%20Naval%20Academy%20Examination', '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'current-affairs', label: 'Current Affairs' },
    { id: 'defense-news', label: 'Defense News' },
    { id: 'ssb', label: 'SSB Preparation' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'pyqs', label: 'NDA PYQs', icon: FileText },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'support', label: 'Customer Support', icon: MessageCircle },
    { id: 'about', label: 'About Us' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-bronze/30 bg-gradient-to-r from-navy-dark via-navy to-navy-dark backdrop-blur supports-[backdrop-filter]:bg-navy/95 shadow-metallic">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 hover:opacity-90 transition-all group"
          >
            <img 
              src="/assets/IMG_20260127_204955_580.jpg" 
              alt="UpcomingChat Logo" 
              className="h-12 w-12 rounded-full emblem-glow object-cover border-2 border-bronze/50 group-hover:border-gold/70 transition-all" 
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-gold">UpcomingChat 🔴</span>
              <span className="text-xs text-bronze-light">Excellence in Defense</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? 'default' : 'ghost'}
                  onClick={() => onNavigate(item.id as PageType)}
                  size="sm"
                  className={currentPage === item.id ? 'metallic-button text-white' : 'text-bronze-light hover:text-gold hover:bg-navy-light/50'}
                >
                  {Icon && <Icon className="h-4 w-4 mr-1" />}
                  {item.label}
                </Button>
              );
            })}
            {hasAdminAccess && (
              <Button
                variant={currentPage === 'admin' ? 'default' : 'ghost'}
                onClick={() => onNavigate('admin')}
                size="sm"
                className={currentPage === 'admin' ? 'metallic-button text-white' : 'text-bronze-light hover:text-gold hover:bg-navy-light/50'}
              >
                <Shield className="h-4 w-4 mr-2" />
                {isAdmin ? 'Admin' : 'Sub-Admin'}
              </Button>
            )}
            {/* Apply for NDA Exam Link */}
            <Button
              variant="outline"
              onClick={handleApplyForNDA}
              size="sm"
              className="gold-accent text-navy-dark border-gold/50 hover:border-gold font-semibold ml-2"
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              Apply NDA
            </Button>
          </nav>

          {/* Auth Buttons & Profile & Mobile Menu */}
          <div className="flex items-center space-x-2">
            {isAuthenticated ? (
              <>
                {/* Uccoins Balance */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate('uccoins')}
                  className="hidden sm:flex items-center gap-2 gold-accent text-navy-dark border-gold/50 hover:border-gold font-semibold"
                >
                  <img src="/assets/generated/uccoin-icon-transparent.dim_64x64.png" alt="Uccoin" className="h-5 w-5" />
                  <span>
                    {coinBalance ? Number(coinBalance).toLocaleString() : '0'}
                  </span>
                </Button>

                {/* Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full border-2 border-bronze/50 hover:border-gold/70 transition-all">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={getProfilePicUrl()} />
                        <AvatarFallback className="bg-bronze/20 text-gold font-bold">
                          {userProfile?.name.charAt(0).toUpperCase() || '?'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 metallic-edge bg-navy-dark border-bronze/30" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none text-gold">{userProfile?.name || 'User'}</p>
                        <p className="text-xs leading-none text-bronze-light">UpcomingChat Aspirant</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-bronze/20" />
                    <DropdownMenuItem onClick={() => onNavigate('profile')} className="text-bronze-light hover:text-gold hover:bg-navy-light/50">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('uccoins')} className="text-bronze-light hover:text-gold hover:bg-navy-light/50">
                      <Coins className="mr-2 h-4 w-4" />
                      <span>Uccoins Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-bronze/20" />
                    <DropdownMenuItem onClick={handleLogout} className="text-bronze-light hover:text-gold hover:bg-navy-light/50">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button
                  onClick={() => onNavigate('admin-login')}
                  variant="ghost"
                  size="sm"
                  className="hidden sm:flex text-bronze-light hover:text-gold hover:bg-navy-light/50"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Admin Login
                </Button>
                <Button
                  onClick={() => onNavigate('aspirant-login')}
                  variant="default"
                  size="sm"
                  className="metallic-button text-white"
                >
                  <UserCircle className="h-4 w-4 mr-2" />
                  Aspirant Login
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-bronze-light hover:text-gold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 space-y-2 border-t border-bronze/30">
            {isAuthenticated && (
              <>
                <Button
                  variant="outline"
                  className="w-full justify-start gold-accent text-navy-dark border-gold/50 font-semibold"
                  onClick={() => {
                    onNavigate('uccoins');
                    setMobileMenuOpen(false);
                  }}
                >
                  <img src="/assets/generated/uccoin-icon-transparent.dim_64x64.png" alt="Uccoin" className="h-5 w-5 mr-2" />
                  <span>
                    {coinBalance ? Number(coinBalance).toLocaleString() : '0'} Uccoins
                  </span>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-bronze-light hover:text-gold hover:bg-navy-light/50"
                  onClick={() => {
                    onNavigate('profile');
                    setMobileMenuOpen(false);
                  }}
                >
                  <User className="h-4 w-4 mr-2" />
                  My Profile
                </Button>
              </>
            )}
            {/* Apply for NDA Exam - Mobile */}
            <Button
              variant="outline"
              className="w-full justify-start gold-accent text-navy-dark border-gold/50 font-semibold"
              onClick={() => {
                handleApplyForNDA();
                setMobileMenuOpen(false);
              }}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Apply for NDA Exam
            </Button>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? 'default' : 'ghost'}
                  className={`w-full justify-start ${currentPage === item.id ? 'metallic-button text-white' : 'text-bronze-light hover:text-gold hover:bg-navy-light/50'}`}
                  onClick={() => {
                    onNavigate(item.id as PageType);
                    setMobileMenuOpen(false);
                  }}
                >
                  {Icon && <Icon className="h-4 w-4 mr-2" />}
                  {item.label}
                </Button>
              );
            })}
            {hasAdminAccess && (
              <Button
                variant={currentPage === 'admin' ? 'default' : 'ghost'}
                className={`w-full justify-start ${currentPage === 'admin' ? 'metallic-button text-white' : 'text-bronze-light hover:text-gold hover:bg-navy-light/50'}`}
                onClick={() => {
                  onNavigate('admin');
                  setMobileMenuOpen(false);
                }}
              >
                <Shield className="h-4 w-4 mr-2" />
                {isAdmin ? 'Admin Panel' : 'Sub-Admin Panel'}
              </Button>
            )}
            {!isAuthenticated && (
              <>
                <div className="border-t border-bronze/30 pt-2 mt-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-bronze-light hover:text-gold hover:bg-navy-light/50"
                    onClick={() => {
                      onNavigate('admin-login');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Admin Login
                  </Button>
                  <Button
                    variant="default"
                    className="w-full justify-start mt-2 metallic-button text-white"
                    onClick={() => {
                      onNavigate('aspirant-login');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <UserCircle className="h-4 w-4 mr-2" />
                    Aspirant Login
                  </Button>
                </div>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
