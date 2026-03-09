import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useEffect } from 'react';
import type { PageType } from '../App';

interface AdminLoginPageProps {
  onNavigate: (page: PageType) => void;
}

export default function AdminLoginPage({ onNavigate }: AdminLoginPageProps) {
  const { login, identity, isInitializing, isLoggingIn, isLoginError } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (isAuthenticated && !checkingAdmin && isAdmin) {
      // Redirect to admin panel after successful admin login
      setTimeout(() => onNavigate('admin'), 1000);
    }
  }, [isAuthenticated, isAdmin, checkingAdmin, onNavigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Admin login error:', error);
    }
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
            <Shield className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="text-muted-foreground">
            Secure access for platform administrators
          </p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader>
            <CardTitle>Administrator Access</CardTitle>
            <CardDescription>
              Login with Internet Identity to access the admin panel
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
                      <Shield className="h-4 w-4 mr-2" />
                      Login with Internet Identity
                    </>
                  )}
                </Button>

                {isLoginError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Login failed. Please try again.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="text-center text-sm text-muted-foreground">
                  <p>Only authorized administrators can access the admin panel.</p>
                </div>
              </>
            ) : checkingAdmin ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <span className="ml-2 text-sm text-muted-foreground">Verifying admin access...</span>
              </div>
            ) : isAdmin ? (
              <Alert className="border-green-500/50 bg-green-500/10">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-600">
                  Admin access verified! Redirecting to admin panel...
                </AlertDescription>
              </Alert>
            ) : (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  You do not have administrator privileges. Please contact the platform owner if you believe this is an error.
                </AlertDescription>
              </Alert>
            )}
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
