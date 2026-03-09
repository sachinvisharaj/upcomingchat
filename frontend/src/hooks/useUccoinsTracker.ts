import { useEffect, useRef, useCallback } from 'react';
import { useInternetIdentity } from './useInternetIdentity';
import { useAddCoinReward } from './useQueries';
import { toast } from 'sonner';

const REWARD_INTERVAL = 2 * 60 * 1000; // 2 minutes in milliseconds
const REWARD_AMOUNT = BigInt(50);
const ACTIVITY_TIMEOUT = 30000; // 30 seconds of inactivity before pausing

export function useUccoinsTracker() {
  const { identity } = useInternetIdentity();
  const addCoinReward = useAddCoinReward();
  const lastActivityRef = useRef<number>(Date.now());
  const rewardTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activityCheckRef = useRef<NodeJS.Timeout | null>(null);
  const isActiveRef = useRef<boolean>(true);

  const isAuthenticated = !!identity;

  const updateActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    if (!isActiveRef.current) {
      isActiveRef.current = true;
    }
  }, []);

  const checkActivity = useCallback(() => {
    const timeSinceLastActivity = Date.now() - lastActivityRef.current;
    if (timeSinceLastActivity > ACTIVITY_TIMEOUT) {
      isActiveRef.current = false;
    }
  }, []);

  const awardCoins = useCallback(async () => {
    if (!isAuthenticated || !isActiveRef.current) {
      return;
    }

    try {
      await addCoinReward.mutateAsync(REWARD_AMOUNT);
      toast.success('🪙 +50 Uccoins earned!', {
        description: 'Keep learning to earn more rewards',
      });
    } catch (error) {
      console.error('Failed to award coins:', error);
    }
  }, [isAuthenticated, addCoinReward]);

  useEffect(() => {
    if (!isAuthenticated) {
      // Clear timers if user logs out
      if (rewardTimerRef.current) {
        clearInterval(rewardTimerRef.current);
        rewardTimerRef.current = null;
      }
      if (activityCheckRef.current) {
        clearInterval(activityCheckRef.current);
        activityCheckRef.current = null;
      }
      return;
    }

    // Track user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach((event) => {
      window.addEventListener(event, updateActivity);
    });

    // Start reward timer
    rewardTimerRef.current = setInterval(() => {
      awardCoins();
    }, REWARD_INTERVAL);

    // Check activity periodically
    activityCheckRef.current = setInterval(() => {
      checkActivity();
    }, 10000); // Check every 10 seconds

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, updateActivity);
      });
      if (rewardTimerRef.current) {
        clearInterval(rewardTimerRef.current);
      }
      if (activityCheckRef.current) {
        clearInterval(activityCheckRef.current);
      }
    };
  }, [isAuthenticated, updateActivity, checkActivity, awardCoins]);

  return {
    isTracking: isAuthenticated && isActiveRef.current,
  };
}
