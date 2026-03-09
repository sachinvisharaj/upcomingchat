import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code2, GraduationCap, Heart, Target, Sparkles } from 'lucide-react';
import { SiPython, SiCplusplus, SiTelegram } from 'react-icons/si';

export default function AboutUsPage() {
  const skills = [
    { name: 'Python', icon: SiPython },
    { name: 'Java', icon: Code2 },
    { name: 'C++', icon: SiCplusplus },
    { name: 'Web Development', icon: Code2 },
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <Badge variant="secondary" className="mb-2">
          <Sparkles className="h-3 w-3 mr-1" />
          About the Creator
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold">
          Empowering <span className="text-primary">UpcomingChat 🔴 Aspirants</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A platform built by an aspirant, for aspirants — dedicated to helping fellow defense candidates succeed
        </p>
      </section>

      {/* Creator Profile */}
      <section className="max-w-4xl mx-auto">
        <Card className="border-2">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Meet the Creator</h2>
              <p className="text-muted-foreground">
                Hacker, web developer, and UpcomingChat 🔴 aspirant — an 11th-grade student from Jharkhand with knowledge of
                Python, Java, C++, and other programming languages, passionate about helping fellow UpcomingChat 🔴 aspirants.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span>
                  <strong>Education:</strong> 11th Grade Student
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Target className="h-5 w-5 text-primary" />
                <span>
                  <strong>Location:</strong> Jharkhand, India
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Heart className="h-5 w-5 text-primary" />
                <span>
                  <strong>Passion:</strong> UpcomingChat 🔴 Aspirant & Tech Enthusiast
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-muted-foreground">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill.name} variant="outline" className="px-3 py-1">
                    <skill.icon className="h-3 w-3 mr-1" />
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Mission Section */}
      <section className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Our Mission</h2>
          <p className="text-muted-foreground">Guiding aspirants towards their defense dreams</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Daily Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Providing fresh current affairs, defense news, and study materials every day to keep you ahead
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Comprehensive Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                From SSB preparation tips to practice quizzes, everything you need in one place
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Built with Passion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Created by an aspirant who understands the journey and challenges you face
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Motivational Message */}
      <section className="max-w-3xl mx-auto">
        <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border-2 border-primary/20">
          <CardContent className="p-8 text-center space-y-4">
            <div className="inline-flex p-3 rounded-full bg-primary/10 mb-2">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">A Message to Fellow Aspirants</h3>
            <p className="text-muted-foreground leading-relaxed">
              "The journey to defense excellence is challenging but incredibly rewarding. This platform is my contribution to our
              shared dream — to serve the nation with honor and pride. Every article, every quiz, and every resource
              here is crafted with the understanding of what we need to succeed. Together, let's prepare, persevere,
              and achieve our goals. Your dedication today shapes the defender you'll become tomorrow."
            </p>
            <div className="pt-4">
              <p className="font-semibold text-primary">— A Fellow UpcomingChat 🔴 Aspirant</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Telegram Community Section */}
      <section className="max-w-3xl mx-auto">
        <Card className="bg-gradient-to-br from-[oklch(0.55_0.15_220)]/10 to-background border-2 border-[oklch(0.55_0.15_220)]/20">
          <CardContent className="p-8 text-center space-y-4">
            <div className="inline-flex p-3 rounded-full bg-[oklch(0.55_0.15_220)]/10 mb-2">
              <SiTelegram className="h-8 w-8 text-[oklch(0.55_0.15_220)]" />
            </div>
            <h3 className="text-2xl font-bold">Join Our Telegram Community</h3>
            <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Connect with thousands of UpcomingChat 🔴 aspirants like you. Get instant updates, share preparation tips, discuss
              strategies, and stay motivated throughout your journey. Join <strong>Upcomingchat</strong> today!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[oklch(0.55_0.15_220)] hover:bg-[oklch(0.50_0.15_220)] text-white"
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
          </CardContent>
        </Card>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-4 py-8">
        <h3 className="text-2xl font-bold">Join the Journey</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Whether you're just starting your preparation or in the final stages, this platform is here to support you
          every step of the way. Let's achieve our defense dreams together!
        </p>
      </section>
    </div>
  );
}
