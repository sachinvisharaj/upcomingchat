import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CurrentAffair, QuizQuestion, SSBArticle, QuizScore, UserProfile, UserRole, DefenseNewsItem, Review, CoinReward, AIContentStatus, PYQ, HeroAnnouncement } from '../backend';
import { ExternalBlob } from '../backend';
import { toast } from 'sonner';
import { Principal } from '@icp-sdk/core/principal';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Profile saved successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to save profile: ${error.message}`);
    },
  });
}

// Uccoins Queries
export function useGetCoinBalance() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['coinBalance'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCoinBalance();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

export function useGetRewardHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<CoinReward[]>({
    queryKey: ['rewardHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRewardHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLastRewardTime() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['lastRewardTime'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getLastRewardTime();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCoinReward() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (amount: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCoinReward(amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coinBalance'] });
      queryClient.invalidateQueries({ queryKey: ['rewardHistory'] });
      queryClient.invalidateQueries({ queryKey: ['lastRewardTime'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
    onError: (error: Error) => {
      console.error('Failed to add coin reward:', error);
    },
  });
}

export function useGetAllUserCoinBalances() {
  const { actor, isFetching } = useActor();

  return useQuery<[Principal, bigint][]>({
    queryKey: ['allUserCoinBalances'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllUserCoinBalances();
    },
    enabled: !!actor && !isFetching,
  });
}

// Current Affairs Queries
export function useGetCurrentAffairs() {
  const { actor, isFetching } = useActor();

  return useQuery<CurrentAffair[]>({
    queryKey: ['currentAffairs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCurrentAffairs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCurrentAffair() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, content, category, source, author }: { title: string; content: string; category: string; source: string; author: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCurrentAffair(title, content, category, source, author);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentAffairs'] });
      toast.success('Current affair added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add current affair: ${error.message}`);
    },
  });
}

export function useDeleteCurrentAffair() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteCurrentAffair(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentAffairs'] });
      toast.success('Current affair deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete current affair: ${error.message}`);
    },
  });
}

// Defense News Queries
export function useGetAllDefenseNews() {
  const { actor, isFetching } = useActor();

  return useQuery<DefenseNewsItem[]>({
    queryKey: ['defenseNews'],
    queryFn: async () => {
      if (!actor) return [];
      const allNews = await actor.getLatestDefenseNews(BigInt(1000));
      return allNews;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDefenseNewsByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<DefenseNewsItem[]>({
    queryKey: ['defenseNews', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDefenseNewsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useGetLatestDefenseNews(count: number) {
  const { actor, isFetching } = useActor();

  return useQuery<DefenseNewsItem[]>({
    queryKey: ['defenseNews', 'latest', count],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLatestDefenseNews(BigInt(count));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDefenseNewsItem(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<DefenseNewsItem | null>({
    queryKey: ['defenseNews', 'item', id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getDefenseNewsItem(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useAddDefenseNews() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      title,
      summary,
      category,
      image,
      source,
    }: {
      title: string;
      summary: string;
      category: string;
      image: ExternalBlob | null;
      source: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addDefenseNews(title, summary, category, image, source);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['defenseNews'] });
      toast.success('Defense news added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add defense news: ${error.message}`);
    },
  });
}

export function useDeleteDefenseNews() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteDefenseNews(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['defenseNews'] });
      toast.success('Defense news deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete defense news: ${error.message}`);
    },
  });
}

// Quiz Questions Queries
export function useGetQuizQuestionsByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<QuizQuestion[]>({
    queryKey: ['quizQuestions', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuizQuestionsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useAddQuizQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      question,
      options,
      correctAnswer,
      category,
      source,
      creator,
    }: {
      question: string;
      options: string[];
      correctAnswer: bigint;
      category: string;
      source: string;
      creator: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addQuizQuestion(question, options, correctAnswer, category, source, creator);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizQuestions'] });
      toast.success('Quiz question added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add quiz question: ${error.message}`);
    },
  });
}

export function useDeleteQuizQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteQuizQuestion(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizQuestions'] });
      toast.success('Quiz question deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete quiz question: ${error.message}`);
    },
  });
}

// SSB Articles Queries
export function useGetSSBArticles() {
  const { actor, isFetching } = useActor();

  return useQuery<SSBArticle[]>({
    queryKey: ['ssbArticles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSSBArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSSBArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, content, author }: { title: string; content: string; author: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addSSBArticle(title, content, author);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ssbArticles'] });
      toast.success('SSB article added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add SSB article: ${error.message}`);
    },
  });
}

export function useDeleteSSBArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteSSBArticle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ssbArticles'] });
      toast.success('SSB article deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete SSB article: ${error.message}`);
    },
  });
}

// Quiz Scores Queries
export function useGetUserScores() {
  const { actor, isFetching } = useActor();

  return useQuery<QuizScore[]>({
    queryKey: ['userScores'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyQuizScores();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitQuizScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (score: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveQuizScore(score);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userScores'] });
      toast.success('Quiz score submitted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to submit score: ${error.message}`);
    },
  });
}

// Admin Queries
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['userRole'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetExtendedRole() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['extendedRole'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getExtendedRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAssignSubAdminRole() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (user: Principal) => {
      if (!actor) throw new Error('Actor not available');
      return actor.assignSubAdminRole(user);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subAdmins'] });
      toast.success('Sub-admin role assigned successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to assign sub-admin role: ${error.message}`);
    },
  });
}

export function useRevokeSubAdminRole() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (user: Principal) => {
      if (!actor) throw new Error('Actor not available');
      return actor.revokeSubAdminRole(user);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subAdmins'] });
      toast.success('Sub-admin role revoked successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to revoke sub-admin role: ${error.message}`);
    },
  });
}

export function useListSubAdmins() {
  const { actor, isFetching } = useActor();

  return useQuery<Principal[]>({
    queryKey: ['subAdmins'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSubAdmins();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserProfile() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (user: Principal) => {
      if (!actor) throw new Error('Actor not available');
      return actor.getUserProfile(user);
    },
  });
}

// Reviews Queries
export function useGetReviews() {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAverageRating() {
  const { actor, isFetching } = useActor();

  return useQuery<number>({
    queryKey: ['averageRating'],
    queryFn: async () => {
      if (!actor) return 0;
      return actor.getAverageRating();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ rating, comment }: { rating: bigint; comment: string | null }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitReview(rating, comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['averageRating'] });
      toast.success('Review submitted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to submit review: ${error.message}`);
    },
  });
}

export function useDeleteReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteReview(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['averageRating'] });
      toast.success('Review deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete review: ${error.message}`);
    },
  });
}

// AI Content Manager Queries
export function useGetAIContentStatus() {
  const { actor, isFetching } = useActor();

  return useQuery<AIContentStatus>({
    queryKey: ['aiContentStatus'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAIContentStatus();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60000, // Refetch every minute
  });
}

export function useUpdateAIContentStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (status: AIContentStatus) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAIContentStatus(status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['aiContentStatus'] });
      toast.success('AI content settings updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update AI settings: ${error.message}`);
    },
  });
}

export function useGetContentQueue() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['contentQueue'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getContentQueue();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAIContentToQueue() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addAIContentToQueue(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contentQueue'] });
      toast.success('Content added to queue');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add content: ${error.message}`);
    },
  });
}

export function useRemoveFromContentQueue() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeFromContentQueue(index);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contentQueue'] });
      toast.success('Content removed from queue');
    },
    onError: (error: Error) => {
      toast.error(`Failed to remove content: ${error.message}`);
    },
  });
}

export function useClearContentQueue() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.clearContentQueue();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contentQueue'] });
      toast.success('Content queue cleared');
    },
    onError: (error: Error) => {
      toast.error(`Failed to clear queue: ${error.message}`);
    },
  });
}

export function useGetNewsFromAPI() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (url: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.getNewsFromAPI(url);
    },
    onError: (error: Error) => {
      toast.error(`Failed to fetch news: ${error.message}`);
    },
  });
}

// NDA PYQs Queries
export function useGetAllPYQs() {
  const { actor, isFetching } = useActor();

  return useQuery<PYQ[]>({
    queryKey: ['pyqs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPYQs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPYQ() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPYQ(id);
    },
  });
}

export function useDownloadPYQ() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.downloadPYQ(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pyqs'] });
    },
    onError: (error: Error) => {
      toast.error(`Failed to download PYQ: ${error.message}`);
    },
  });
}

export function useUploadPYQ() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ year, subject, file, fileSize }: { year: bigint; subject: string; file: ExternalBlob; fileSize: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadPYQ(year, subject, file, fileSize);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pyqs'] });
      toast.success('PYQ uploaded successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to upload PYQ: ${error.message}`);
    },
  });
}

export function useReplacePYQFile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, newFile, newFileSize }: { id: bigint; newFile: ExternalBlob; newFileSize: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.replacePYQFile(id, newFile, newFileSize);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pyqs'] });
      toast.success('PYQ file replaced successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to replace PYQ file: ${error.message}`);
    },
  });
}

export function useDeletePYQ() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deletePYQ(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pyqs'] });
      toast.success('PYQ deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete PYQ: ${error.message}`);
    },
  });
}

export function useUpdatePYQMetadata() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, year, subject }: { id: bigint; year: bigint; subject: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePYQMetadata(id, year, subject);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pyqs'] });
      toast.success('PYQ metadata updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update PYQ metadata: ${error.message}`);
    },
  });
}

export function useSearchPYQs() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (searchTerm: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.searchPYQs(searchTerm);
    },
    onError: (error: Error) => {
      toast.error(`Failed to search PYQs: ${error.message}`);
    },
  });
}

export function useGetPYQsByYear() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (year: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPYQsByYear(year);
    },
    onError: (error: Error) => {
      toast.error(`Failed to filter PYQs: ${error.message}`);
    },
  });
}

export function useGetPYQCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['pyqCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getPYQCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllPYQDownloadStats() {
  const { actor, isFetching } = useActor();

  return useQuery<[bigint, bigint][]>({
    queryKey: ['pyqDownloadStats'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPYQDownloadStats();
    },
    enabled: !!actor && !isFetching,
  });
}

// Hero Announcement Queries
export function useCheckHeroAnnouncement() {
  const { actor, isFetching } = useActor();

  return useQuery<HeroAnnouncement>({
    queryKey: ['heroAnnouncement'],
    queryFn: async () => {
      if (!actor) return { pyqBanner: false };
      return actor.checkHeroAnnouncement();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetHeroAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (announcement: HeroAnnouncement) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setHeroAnnouncement(announcement);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['heroAnnouncement'] });
      toast.success('Announcement updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update announcement: ${error.message}`);
    },
  });
}
