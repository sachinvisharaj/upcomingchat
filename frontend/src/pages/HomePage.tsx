import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useGetLatestDefenseNews, useGetCallerUserProfile, useCheckHeroAnnouncement } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { BookOpen, Newspaper, Target, Brain, TrendingUp, Users, Calendar, Award, FileText, Sparkles, ExternalLink } from 'lucide-react';
import type { PageType } from '../App';
import { Gender } from '../backend';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const { data: latestNews = [], isLoading: newsLoading } = useGetLatestDefenseNews(5);
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: heroAnnouncement } = useCheckHeroAnnouncement();
  const [greetingVisible, setGreetingVisible] = useState(false);

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (isAuthenticated && userProfile) {
      setGreetingVisible(true);
    }
  }, [isAuthenticated, userProfile]);

  const getGreeting = (): { line1: string; line2: string } => {
    if (!userProfile) {
      return {
        line1: 'JAI HIND 🎖️ Proud Aspirant',
        line2: "How's The Josh! Warrior 💯",
      };
    }

    const title = userProfile.gender === Gender.male ? 'Mr.' : userProfile.gender === Gender.female ? 'Ms.' : '';
    return {
      line1: `JAI HIND 🎖️ ${title} ${userProfile.name}`,
      line2: "How's The Josh! Warrior 💯",
    };
  };

  const features = [
    {
      icon: Newspaper,
      title: 'Daily Current Affairs',
      description: 'Stay updated with the latest news and developments relevant to defense preparation',
      page: 'current-affairs' as const,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-950',
    },
    {
      icon: Target,
      title: 'Defense News',
      description: 'Latest updates on Indian defense, army operations, and military developments',
      page: 'defense-news' as const,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-950',
    },
    {
      icon: Users,
      title: 'SSB Preparation',
      description: 'Comprehensive guides and tips for cracking the SSB interview',
      page: 'ssb' as const,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-950',
    },
    {
      icon: Brain,
      title: 'Practice Quizzes',
      description: 'Test your knowledge with daily and weekly quizzes on various topics',
      page: 'quiz' as const,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-950',
    },
  ];

  const stats = [
    { icon: BookOpen, label: 'Study Resources', value: '100+' },
    { icon: Newspaper, label: 'Daily Updates', value: 'Fresh' },
    { icon: Brain, label: 'Quiz Questions', value: '500+' },
    { icon: Award, label: 'Success Stories', value: 'Many' },
  ];

  const powerFeatures = [
    {
      icon: '/assets/generated/current-affairs-icon-transparent.dim_64x64.png',
      title: 'Daily Current Affairs & Defense News',
      emoji: '📰',
    },
    {
      icon: '/assets/generated/ai-auto-updates-icon-transparent.dim_64x64.png',
      title: 'AI Auto-updates',
      emoji: '🤖',
    },
    {
      icon: '/assets/generated/nda-quiz-practice-icon-transparent.dim_64x64.png',
      title: 'NDA Quiz Practice',
      emoji: '🧠',
    },
    {
      icon: '/assets/generated/ssb-preparation-icon-transparent.dim_64x64.png',
      title: 'SSB Preparation',
      emoji: '🎯',
    },
    {
      icon: '/assets/generated/admin-panel-icon-transparent.dim_64x64.png',
      title: 'Admin & Sub-admin Panel',
      emoji: '🔐',
    },
    {
      icon: '/assets/generated/uccoins-reward-icon-transparent.dim_64x64.png',
      title: 'Uccoins Reward System',
      emoji: '💰',
    },
    {
      icon: '/assets/generated/editable-profiles-icon-transparent.dim_64x64.png',
      title: 'Editable Profiles',
      emoji: '🧑‍🎓',
    },
    {
      icon: '/assets/generated/personalized-greeting-icon-transparent.dim_64x64.png',
      title: 'Personalized Greeting',
      emoji: '🇮🇳',
    },
    {
      icon: '/assets/generated/reviews-rating-icon-transparent.dim_64x64.png',
      title: 'Reviews',
      emoji: '⭐⭐⭐⭐⭐',
    },
    {
      icon: '/assets/generated/ai-support-assistant-icon-transparent.dim_64x64.png',
      title: 'AI Support Assistant',
      emoji: '💬',
    },
    {
      icon: '/assets/generated/nda-pyqs-pdf-icon-transparent.dim_64x64.png',
      title: 'NDA PYQs PDFs',
      emoji: '📚',
    },
    {
      icon: '/assets/generated/apply-nda-exam-icon-transparent.dim_64x64.png',
      title: 'Apply for NDA Exam',
      emoji: '🔗',
    },
    {
      icon: '/assets/generated/telegram-community-icon-transparent.dim_64x64.png',
      title: 'Telegram & Community',
      emoji: '📱',
    },
    {
      icon: '/assets/generated/military-theme-icon-transparent.dim_64x64.png',
      title: 'Military Theme',
      emoji: '⚔️',
    },
  ];

  const greeting = getGreeting();

  const handleApplyForNDA = () => {
    window.open('https://upsc.gov.in/examinations/National%20Defence%20Academy%20and%20Naval%20Academy%20Examination', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Personalized Greeting Section */}
      {isAuthenticated && greetingVisible && (
        <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy shadow-metallic-lg">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          <div className="container mx-auto px-4 py-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-4">
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2 text-gold">{greeting.line1}</h2>
                <p className="text-xl md:text-3xl font-semibold animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 text-bronze-light">
                  {greeting.line2}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light shadow-metallic-lg">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <img 
                src="/assets/IMG_20260127_204955_580.jpg" 
                alt="UpcomingChat Emblem" 
                className="h-32 w-32 md:h-40 md:w-40 rounded-full object-cover border-4 border-bronze shadow-metallic-lg animate-emblem-pulse" 
              />
            </div>
            <Badge variant="secondary" className="mb-4 bronze-accent text-white border-bronze">
              <TrendingUp className="h-3 w-3 mr-1" />
              Your Path to Defense Excellence
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gold">
              Welcome to <span className="text-bronze-light">UpcomingChat 🔴</span>
            </h1>
            <p className="text-lg md:text-xl text-bronze-light max-w-2xl mx-auto">
              Your comprehensive platform for defense preparation. Get daily updates, current affairs,
              SSB preparation resources, and practice quizzes — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => onNavigate('current-affairs')} className="metallic-button text-white">
                <BookOpen className="h-5 w-5 mr-2" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate('quiz')} className="border-bronze text-bronze-light hover:bg-bronze/10 hover:text-gold">
                <Brain className="h-5 w-5 mr-2" />
                Take a Quiz
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Apply for NDA Exam Section */}
      <section className="container mx-auto px-4">
        <Card className="metallic-edge bg-gradient-to-br from-gold/10 via-gold/5 to-bronze/10 border-gold shadow-metallic-lg overflow-hidden relative">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <CardContent className="py-12 text-center space-y-6 relative z-10">
            <div className="inline-flex p-4 rounded-full bg-gold/20 border-2 border-gold/50 mb-4">
              <ExternalLink className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gold">Apply for NDA Exam</h3>
            <p className="text-bronze-light max-w-2xl mx-auto text-lg">
              Ready to take the next step? Apply for the National Defence Academy exam through the official UPSC portal.
            </p>
            <div className="flex flex-col items-center gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={handleApplyForNDA}
                className="gold-accent text-navy-dark hover:bg-gold-light font-bold text-lg px-8 py-6 shadow-metallic-lg hover:shadow-metallic-xl transition-all transform hover:scale-105"
              >
                <ExternalLink className="h-6 w-6 mr-2" />
                Apply for NDA Exam
              </Button>
              <p className="text-sm text-bronze-light italic flex items-center gap-2">
                <ExternalLink className="h-4 w-4" />
                You will be redirected to the official UPSC website to apply.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* PYQs Announcement Banner */}
      {heroAnnouncement?.pyqBanner && (
        <section className="container mx-auto px-4">
          <Alert className="metallic-edge bg-gradient-to-r from-gold/20 via-bronze/20 to-gold/20 border-gold/50 shadow-metallic-lg animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-gold/20 border border-gold/50">
                <FileText className="h-6 w-6 text-gold" />
              </div>
              <div className="flex-1">
                <AlertTitle className="text-2xl font-bold text-gold flex items-center gap-2">
                  📚 NDA PYQs Added — Check the PYQs Section Now!
                  <Sparkles className="h-5 w-5 text-gold animate-pulse" />
                </AlertTitle>
                <AlertDescription className="text-bronze-light text-base mt-1">
                  Sample NDA Past Year Question Papers from 2015-2024 are now available for download. Access Mathematics and GAT papers to boost your preparation!
                </AlertDescription>
              </div>
              <Button 
                onClick={() => onNavigate('pyqs')} 
                className="metallic-button text-white"
                size="lg"
              >
                <FileText className="h-5 w-5 mr-2" />
                View PYQs
              </Button>
            </div>
          </Alert>
        </section>
      )}

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center metallic-edge bg-gradient-to-br from-card to-navy-dark/5 border-bronze/30 hover:shadow-metallic-lg transition-all">
              <CardContent className="pt-6">
                <div className="inline-flex p-3 rounded-full bg-bronze/10 mb-3 border border-bronze/30">
                  <stat.icon className="h-6 w-6 text-gold" />
                </div>
                <div className="text-2xl font-bold text-gold">{stat.value}</div>
                <div className="text-sm text-bronze-light">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gold">Everything You Need to Succeed</h2>
          <p className="text-bronze-light max-w-2xl mx-auto">
            Comprehensive resources designed specifically for defense aspirants
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="metallic-edge bg-gradient-to-br from-card to-navy-dark/5 border-bronze/30 hover:shadow-metallic-lg transition-all cursor-pointer group"
              onClick={() => onNavigate(feature.page)}
            >
              <CardHeader>
                <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} w-fit mb-2 border border-bronze/20`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-gold group-hover:text-gold-light transition-colors">{feature.title}</CardTitle>
                <CardDescription className="text-bronze-light">{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="w-full text-bronze-light hover:text-gold hover:bg-navy-light/50">
                  Explore →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Latest Defense Updates */}
      <section className="container mx-auto px-4">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gold">Latest Defense Updates</h2>
              <p className="text-bronze-light mt-1">Stay informed with the latest defense news</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate('defense-news')} className="border-bronze text-bronze-light hover:bg-bronze/10 hover:text-gold">
              View All
            </Button>
          </div>

          {newsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse metallic-edge border-bronze/30">
                  <div className="h-48 bg-navy-light" />
                  <CardHeader>
                    <div className="h-4 bg-navy-light rounded w-3/4 mb-2" />
                    <div className="h-3 bg-navy-light rounded w-full" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : latestNews.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestNews.slice(0, 3).map((news) => (
                <Card key={news.id.toString()} className="overflow-hidden metallic-edge bg-gradient-to-br from-card to-navy-dark/5 border-bronze/30 hover:shadow-metallic-lg transition-all group">
                  {news.image && (
                    <div className="h-48 overflow-hidden border-b border-bronze/30">
                      <img
                        src={news.image.getDirectURL()}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="bronze-accent text-white border-bronze/50">{news.category}</Badge>
                      <span className="text-xs text-bronze-light flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(Number(news.timestamp) / 1000000).toLocaleDateString()}
                      </span>
                    </div>
                    <CardTitle className="text-lg line-clamp-2 text-gold group-hover:text-gold-light transition-colors">{news.title}</CardTitle>
                    <CardDescription className="line-clamp-2 text-bronze-light">{news.summary}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="metallic-edge border-bronze/30">
              <CardContent className="py-12 text-center text-bronze-light">
                No defense news available yet. Check back soon!
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Power of UpcomingChat Infographic Section */}
      <section className="container mx-auto px-4">
        <div className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light shadow-metallic-lg rounded-lg border-2 border-gold/30">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          <div className="relative z-10 py-16 px-4">
            {/* Section Header with NDA Logo */}
            <div className="text-center space-y-6 mb-12">
              <div className="flex justify-center mb-4">
                <img 
                  src="/assets/IMG_20260127_204955_580.jpg" 
                  alt="NDA Logo" 
                  className="h-20 w-20 md:h-24 md:w-24 rounded-full object-cover border-4 border-gold shadow-metallic-lg animate-emblem-pulse" 
                />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gold">
                Power of <span className="text-bronze-light">UpcomingChat 🔴</span>
              </h2>
              <p className="text-lg text-bronze-light max-w-3xl mx-auto">
                Discover all the powerful features designed to accelerate your defense preparation journey
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
              {powerFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="group relative metallic-edge bg-gradient-to-br from-card/80 to-navy-dark/40 border-bronze/40 hover:border-gold/60 hover:shadow-metallic-lg transition-all duration-300 rounded-lg p-4 md:p-6 text-center backdrop-blur-sm"
                >
                  <div className="flex flex-col items-center space-y-3">
                    {/* Icon */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl group-hover:bg-gold/30 transition-all"></div>
                      <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-gradient-to-br from-gold/10 to-bronze/10 rounded-full border-2 border-gold/30 group-hover:border-gold/60 transition-all">
                        <img 
                          src={feature.icon} 
                          alt={feature.title}
                          className="w-8 h-8 md:w-10 md:h-10 object-contain"
                        />
                      </div>
                    </div>

                    {/* Title with Emoji */}
                    <div className="space-y-1">
                      <div className="text-xl md:text-2xl">{feature.emoji}</div>
                      <h3 className="text-xs md:text-sm font-semibold text-gold group-hover:text-gold-light transition-colors leading-tight">
                        {feature.title}
                      </h3>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-gold/20 transition-all pointer-events-none"></div>
                </div>
              ))}
            </div>

            {/* Bottom Tagline */}
            <div className="text-center mt-12">
              <p className="text-bronze-light text-lg md:text-xl font-medium">
                Everything you need to succeed in your defense career — all in one platform
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <Card className="metallic-edge bg-gradient-to-br from-navy via-navy-light to-navy-dark border-bronze shadow-metallic-lg">
          <CardContent className="py-12 text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-gold">Ready to Begin Your Journey?</h3>
            <p className="text-bronze-light max-w-2xl mx-auto">
              Join thousands of defense aspirants who are preparing with us. Start your preparation today and take the
              first step towards serving the nation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => onNavigate('aspirant-login')} className="metallic-button text-white">
                <Users className="h-5 w-5 mr-2" />
                Get Started
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate('about')} className="border-bronze text-bronze-light hover:bg-bronze/10 hover:text-gold">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
