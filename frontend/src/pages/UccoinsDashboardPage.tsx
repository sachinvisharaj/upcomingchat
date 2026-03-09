import { useGetCoinBalance, useGetRewardHistory, useGetCallerUserProfile } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Coins, TrendingUp, Clock, Award, Calendar, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function UccoinsDashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: coinBalance } = useGetCoinBalance();
  const { data: rewardHistory = [] } = useGetRewardHistory();
  const { data: userProfile } = useGetCallerUserProfile();
  const [timeUntilReward, setTimeUntilReward] = useState(120);
  const [progressPercentage, setProgressPercentage] = useState(0);

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      setTimeUntilReward((prev) => {
        if (prev <= 1) {
          return 120; // Reset to 2 minutes
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  useEffect(() => {
    const percentage = ((120 - timeUntilReward) / 120) * 100;
    setProgressPercentage(percentage);
  }, [timeUntilReward]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateStats = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = BigInt(today.getTime() * 1000000);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);
    const weekAgoTimestamp = BigInt(weekAgo.getTime() * 1000000);

    const todayEarnings = rewardHistory
      .filter((r) => r.timestamp >= todayTimestamp)
      .reduce((sum, r) => sum + Number(r.amount), 0);

    const weekEarnings = rewardHistory
      .filter((r) => r.timestamp >= weekAgoTimestamp)
      .reduce((sum, r) => sum + Number(r.amount), 0);

    return { todayEarnings, weekEarnings };
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert>
          <Coins className="h-4 w-4" />
          <AlertDescription>Please log in to view your Uccoins dashboard and start earning rewards.</AlertDescription>
        </Alert>
      </div>
    );
  }

  const stats = calculateStats();

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-gradient-to-br from-yellow-100 to-amber-100 dark:from-yellow-900 dark:to-amber-900 mb-4">
          <img src="/assets/generated/uccoin-icon-transparent.dim_64x64.png" alt="Uccoin" className="h-16 w-16" />
        </div>
        <h1 className="text-4xl font-bold">Uccoins Dashboard</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Earn 50 Uccoins every 2 minutes of active learning. Keep engaging with the platform to maximize your rewards!
        </p>
      </div>

      {/* Main Balance Card */}
      <Card className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-yellow-950 dark:via-amber-950 dark:to-orange-950 border-2 border-yellow-300 dark:border-yellow-700">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Coins className="h-12 w-12 text-yellow-600 dark:text-yellow-400" />
              <div>
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <p className="text-5xl font-bold text-yellow-700 dark:text-yellow-300">
                  {coinBalance ? Number(coinBalance).toLocaleString() : '0'}
                </p>
              </div>
            </div>
            {userProfile && (
              <p className="text-sm text-muted-foreground">
                Last earned: {new Date(Number(userProfile.lastRewardTime) / 1000000).toLocaleString()}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Next Reward Progress
          </CardTitle>
          <CardDescription>Stay active to earn your next 50 Uccoins</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Time remaining</span>
            <Badge variant="secondary" className="text-lg font-mono">
              {formatTime(timeUntilReward)}
            </Badge>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-yellow-600" />
            <span>Keep browsing, reading, or taking quizzes to stay active</span>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              Today's Earnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.todayEarnings}</div>
            <p className="text-xs text-muted-foreground mt-1">Uccoins earned today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              Weekly Earnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.weekEarnings}</div>
            <p className="text-xs text-muted-foreground mt-1">Uccoins earned this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Award className="h-4 w-4 text-purple-600" />
              Total Rewards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{rewardHistory.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Rewards received</p>
          </CardContent>
        </Card>
      </div>

      {/* Earning History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Earning History
          </CardTitle>
          <CardDescription>Your recent Uccoins rewards</CardDescription>
        </CardHeader>
        <CardContent>
          {rewardHistory.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Coins className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No rewards yet. Start exploring the platform to earn Uccoins!</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {[...rewardHistory].reverse().map((reward) => (
                <div
                  key={reward.id.toString()}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900">
                      <Coins className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-yellow-700 dark:text-yellow-300">
                        +{Number(reward.amount)} Uccoins
                      </p>
                      <p className="text-xs text-muted-foreground">{formatDate(reward.timestamp)}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Active Time Reward</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Banner */}
      <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">How to Earn More Uccoins</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Stay active on the platform by reading articles and taking quizzes</li>
                <li>• Earn 50 Uccoins automatically every 2 minutes of active time</li>
                <li>• Mouse movements, clicks, and keyboard activity count as active time</li>
                <li>• Rewards pause after 30 seconds of inactivity to ensure fair distribution</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
