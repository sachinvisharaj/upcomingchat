import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UserCircle, Loader2, CheckCircle, AlertCircle, Users } from 'lucide-react';
import { useEffect } from 'react';
import type { PageType } from '../App';

interface AspirantLoginPageProps {
  onNavigate: (page: PageType) => void;
}

export default function AspirantLoginPage({ onNavigate }: AspirantLoginPageProps) {
  const { login, identity, isInitializing, isLoggingIn, isLoginSuccess, isLoginError } = useInternetIdentity();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (isLoginSuccess && isAuthenticated) {
      // Redirect to home after successful login
      setTimeout(() => onNavigate('home'), 1000);
    }
  }, [isLoginSuccess, isAuthenticated, onNavigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Aspirant login error:', error);
    }
  };

  const handleGuestAccess = () => {
    // Guest access - just navigate to home without authentication
    onNavigate('home');
  };

  if (isInitializing) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
            <UserCircle className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Aspirant Login</h1>
          <p className="text-muted-foreground">
            Join the NDA aspirants community
          </p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader>
            <CardTitle>Welcome, Aspirant!</CardTitle>
            <CardDescription>
              Login to track your progress, save quiz scores, and access personalized features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isAuthenticated ? (
              <>
                <Button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="w-full"
                  size="lg"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    <>
                      <UserCircle className="h-4 w-4 mr-2" />
                      Login with Internet Identity
                    </>
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or</span>
                  </div>
                </div>

                <Button
                  onClick={handleGuestAccess}
                  variant="outline"
                  className="w-full"
                  size="lg"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Continue as Guest
                </Button>

                {isLoginError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Login failed. Please try again.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="text-center text-sm text-muted-foreground space-y-2">
                  <p><strong>With Login:</strong> Save quiz scores, track progress, personalized experience</p>
                  <p><strong>As Guest:</strong> Browse content, take quizzes (scores not saved)</p>
                </div>
              </>
            ) : (
              <Alert className="border-green-500/50 bg-green-500/10">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-600">
                  Login successful! Redirecting to home...
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">Why Login?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Track your quiz performance and progress over time</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Save your favorite articles and resources</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Get personalized study recommendations</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Secure and private with Internet Identity</span>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
