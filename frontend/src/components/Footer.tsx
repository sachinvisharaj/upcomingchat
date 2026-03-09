import { Heart } from 'lucide-react';
import { SiTelegram } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import type { PageType } from '../App';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-bronze/30 bg-gradient-to-r from-navy-dark via-navy to-navy-dark mt-auto shadow-metallic">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-6">
          {/* Logo and Telegram Section */}
          <div className="flex flex-col items-center space-y-4 pb-6 border-b border-bronze/30">
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/IMG_20260127_204955_580.jpg" 
                alt="UpcomingChat Logo" 
                className="h-16 w-16 rounded-full emblem-glow object-cover border-2 border-bronze/50" 
              />
              <div className="flex flex-col">
                <span className="font-bold text-xl text-gold">UpcomingChat 🔴</span>
                <span className="text-sm text-bronze-light">Excellence in Defense</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gold">Join Our Community</h3>
            <p className="text-sm text-bronze-light text-center max-w-md">
              Connect with fellow NDA aspirants, get daily updates, and stay motivated on your journey
            </p>
            <Button
              asChild
              variant="default"
              size="lg"
              className="bronze-accent text-white hover:opacity-90 transition-all font-semibold"
            >
              <a
                href="https://t.me/Upcommingchat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <SiTelegram className="h-5 w-5" />
                <span>Join Upcomingchat on Telegram</span>
              </a>
            </Button>
          </div>

          {/* Footer Links */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-bronze-light">
              © 2025. Built with <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-light hover:underline font-medium transition-colors"
              >
                caffeine.ai
              </a>
            </div>
            <div className="flex space-x-6 text-sm">
              <button
                onClick={() => onNavigate('about')}
                className="text-bronze-light hover:text-gold transition-colors"
              >
                About Us
              </button>
              <span className="text-bronze-light">Empowering NDA Aspirants</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

