import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetReviews, useGetAverageRating, useSubmitReview, useGetCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Star, Loader2, User } from 'lucide-react';
import { useState } from 'react';

export default function ReviewsPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: reviews = [], isLoading: reviewsLoading } = useGetReviews();
  const { data: averageRating = 0, isLoading: ratingLoading } = useGetAverageRating();
  const submitReview = useSubmitReview();

  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [comment, setComment] = useState('');

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating === 0) {
      return;
    }
    await submitReview.mutateAsync({
      rating: BigInt(selectedRating),
      comment: comment.trim() || null,
    });
    setSelectedRating(0);
    setComment('');
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            disabled={!interactive}
            onClick={() => interactive && setSelectedRating(star)}
            onMouseEnter={() => interactive && setHoveredRating(star)}
            onMouseLeave={() => interactive && setHoveredRating(0)}
            className={interactive ? 'cursor-pointer transition-transform hover:scale-110' : ''}
          >
            <Star
              className={`h-5 w-5 ${
                star <= (interactive ? (hoveredRating || selectedRating) : rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Platform Reviews</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Share your experience and help us improve the NDA Aspirants Platform
        </p>
      </div>

      {/* Average Rating Display */}
      <Card className="mb-8 max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Overall Rating</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          {ratingLoading ? (
            <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          ) : (
            <>
              <div className="text-5xl font-bold mb-2">{averageRating.toFixed(1)}</div>
              <div className="flex justify-center mb-2">{renderStars(Math.round(averageRating))}</div>
              <p className="text-muted-foreground">Based on {reviews.length} reviews</p>
            </>
          )}
        </CardContent>
      </Card>

      {/* Submit Review Form */}
      {isAuthenticated ? (
        <Card className="mb-8 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Submit Your Review</CardTitle>
            <CardDescription>Rate your experience and share your feedback</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Your Rating *</label>
                {renderStars(selectedRating, true)}
                {selectedRating === 0 && (
                  <p className="text-sm text-muted-foreground mt-1">Click to select a rating</p>
                )}
              </div>

              <div>
                <label htmlFor="comment" className="block text-sm font-medium mb-2">
                  Your Feedback (Optional)
                </label>
                <Textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts about the platform..."
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button type="submit" disabled={selectedRating === 0 || submitReview.isPending} className="w-full">
                {submitReview.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Review'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card className="mb-8 max-w-2xl mx-auto bg-muted/50">
          <CardContent className="text-center py-8">
            <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-medium mb-2">Login to Submit a Review</p>
            <p className="text-muted-foreground">You need to be logged in to share your feedback</p>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Recent Reviews</h2>
        {reviewsLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : reviews.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id.toString()}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {review.userId.toString() === identity?.getPrincipal().toString() && userProfile
                            ? userProfile.name
                            : 'NDA Aspirant'}
                        </p>
                        <p className="text-sm text-muted-foreground">{formatDate(review.timestamp)}</p>
                      </div>
                    </div>
                    {renderStars(Number(review.rating))}
                  </div>
                  {review.comment && <p className="text-muted-foreground mt-2">{review.comment}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
