import { useGetExtendedRole, useAddCurrentAffair, useAddQuizQuestion, useAddSSBArticle, useAddDefenseNews, useGetAllDefenseNews, useDeleteDefenseNews, useGetReviews, useDeleteReview, useAssignSubAdminRole, useRevokeSubAdminRole, useListSubAdmins, useGetUserProfile, useGetAllUserCoinBalances, useGetAIContentStatus, useUpdateAIContentStatus, useGetContentQueue, useRemoveFromContentQueue, useClearContentQueue, useDeleteCurrentAffair, useDeleteQuizQuestion, useGetCurrentAffairs, useGetAllPYQs, useDeletePYQ, useSetHeroAnnouncement, useCheckHeroAnnouncement } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Loader2, Shield, Trash2, Star, User, Users, Info, CheckCircle2, Coins, Bot, RefreshCw, Clock, Sparkles, AlertCircle, FileText, Download, Upload } from 'lucide-react';
import { useState } from 'react';
import { ExtendedRole, ExternalBlob } from '../backend';
import { Principal } from '@icp-sdk/core/principal';
import PYQUploadForm from '../components/PYQUploadForm';

export default function AdminPanel() {
  const { data: userRole, isLoading: roleCheckLoading } = useGetExtendedRole();
  const { data: defenseNews = [] } = useGetAllDefenseNews();
  const { data: currentAffairs = [] } = useGetCurrentAffairs();
  const { data: reviews = [] } = useGetReviews();
  const { data: userCoinBalances = [] } = useGetAllUserCoinBalances();
  const { data: subAdmins = [] } = useListSubAdmins();
  const { data: aiStatus } = useGetAIContentStatus();
  const { data: contentQueue = [] } = useGetContentQueue();
  const { data: allPYQs = [] } = useGetAllPYQs();
  const { data: heroAnnouncement } = useCheckHeroAnnouncement();
  
  const addCurrentAffair = useAddCurrentAffair();
  const addQuizQuestion = useAddQuizQuestion();
  const addSSBArticle = useAddSSBArticle();
  const addDefenseNews = useAddDefenseNews();
  const deleteDefenseNews = useDeleteDefenseNews();
  const deleteCurrentAffair = useDeleteCurrentAffair();
  const deleteQuizQuestion = useDeleteQuizQuestion();
  const deleteReview = useDeleteReview();
  const assignSubAdminRole = useAssignSubAdminRole();
  const revokeSubAdminRole = useRevokeSubAdminRole();
  const getUserProfile = useGetUserProfile();
  const updateAIStatus = useUpdateAIContentStatus();
  const removeFromQueue = useRemoveFromContentQueue();
  const clearQueue = useClearContentQueue();
  const deletePYQ = useDeletePYQ();
  const setHeroAnnouncement = useSetHeroAnnouncement();

  const [currentAffairForm, setCurrentAffairForm] = useState({ title: '', content: '', category: '', source: 'Manual', author: 'Admin' });
  const [quizForm, setQuizForm] = useState({
    question: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correctAnswer: '0',
    category: '',
    source: 'Manual',
    creator: 'Admin',
  });
  const [ssbForm, setSSBForm] = useState({ title: '', content: '', author: '' });
  const [newsForm, setNewsForm] = useState({ title: '', summary: '', category: '', imageFile: null as File | null, source: 'Manual' });
  const [teamForm, setTeamForm] = useState({ principalId: '' });
  const [userProfileName, setUserProfileName] = useState<string | null>(null);

  const isAdmin = userRole === ExtendedRole.admin;
  const isSubAdmin = userRole === ExtendedRole.subAdmin;
  const hasContentAccess = isAdmin || isSubAdmin;

  if (roleCheckLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!hasContentAccess) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert variant="destructive">
          <Shield className="h-4 w-4" />
          <AlertDescription>Access Denied: Admin or Sub-Admin privileges required to view this page.</AlertDescription>
        </Alert>
      </div>
    );
  }

  const handleCurrentAffairSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addCurrentAffair.mutateAsync(currentAffairForm);
    setCurrentAffairForm({ title: '', content: '', category: '', source: 'Manual', author: 'Admin' });
  };

  const handleQuizSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const options = [quizForm.option1, quizForm.option2, quizForm.option3, quizForm.option4];
    await addQuizQuestion.mutateAsync({
      question: quizForm.question,
      options,
      correctAnswer: BigInt(quizForm.correctAnswer),
      category: quizForm.category,
      source: quizForm.source,
      creator: quizForm.creator,
    });
    setQuizForm({ question: '', option1: '', option2: '', option3: '', option4: '', correctAnswer: '0', category: '', source: 'Manual', creator: 'Admin' });
  };

  const handleSSBSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addSSBArticle.mutateAsync(ssbForm);
    setSSBForm({ title: '', content: '', author: '' });
  };

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let imageBlob: ExternalBlob | null = null;

    if (newsForm.imageFile) {
      const arrayBuffer = await newsForm.imageFile.arrayBuffer();
      const imageBytes = new Uint8Array(arrayBuffer);
      imageBlob = ExternalBlob.fromBytes(imageBytes);
    }

    await addDefenseNews.mutateAsync({
      title: newsForm.title,
      summary: newsForm.summary,
      category: newsForm.category,
      image: imageBlob,
      source: newsForm.source,
    });

    setNewsForm({ title: '', summary: '', category: '', imageFile: null, source: 'Manual' });
  };

  const handleDeleteNews = async (id: bigint) => {
    if (confirm('Are you sure you want to delete this news item?')) {
      await deleteDefenseNews.mutateAsync(id);
    }
  };

  const handleDeleteCurrentAffair = async (id: bigint) => {
    if (confirm('Are you sure you want to delete this current affair?')) {
      await deleteCurrentAffair.mutateAsync(id);
    }
  };

  const handleDeleteReview = async (id: bigint) => {
    if (confirm('Are you sure you want to delete this review?')) {
      await deleteReview.mutateAsync(id);
    }
  };

  const handleDeletePYQ = async (id: bigint) => {
    if (confirm('Are you sure you want to delete this PYQ?')) {
      await deletePYQ.mutateAsync(id);
    }
  };

  const handleAssignSubAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const principal = Principal.fromText(teamForm.principalId);
      await assignSubAdminRole.mutateAsync(principal);
      setTeamForm({ principalId: '' });
      setUserProfileName(null);
    } catch (error: any) {
      console.error('Failed to assign role:', error);
    }
  };

  const handleRevokeSubAdmin = async (principal: Principal) => {
    if (confirm('Are you sure you want to revoke sub-admin access?')) {
      await revokeSubAdminRole.mutateAsync(principal);
    }
  };

  const handleLookupUser = async () => {
    try {
      const principal = Principal.fromText(teamForm.principalId);
      const profile = await getUserProfile.mutateAsync(principal);
      if (profile) {
        setUserProfileName(profile.name);
      } else {
        setUserProfileName('User not found');
      }
    } catch (error) {
      setUserProfileName('Invalid Principal ID');
    }
  };

  const handleToggleAutoUpdate = async (field: 'news' | 'quizzes', value: boolean) => {
    if (!aiStatus) return;
    const newStatus = {
      ...aiStatus,
      autoUpdateNews: field === 'news' ? value : aiStatus.autoUpdateNews,
      autoUpdateQuizzes: field === 'quizzes' ? value : aiStatus.autoUpdateQuizzes,
    };
    await updateAIStatus.mutateAsync(newStatus);
  };

  const handleTogglePYQBanner = async (value: boolean) => {
    await setHeroAnnouncement.mutateAsync({ pyqBanner: value });
  };

  const handleRemoveFromQueue = async (index: number) => {
    await removeFromQueue.mutateAsync(BigInt(index));
  };

  const handleClearQueue = async () => {
    if (confirm('Are you sure you want to clear the entire content queue?')) {
      await clearQueue.mutateAsync();
    }
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const formatDateTime = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatFileSize = (bytes: bigint): string => {
    const mb = Number(bytes) / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <Shield className="h-8 w-8" />
          {isAdmin ? 'Admin Panel' : 'Sub-Admin Panel'}
        </h1>
        <p className="text-muted-foreground">
          {isAdmin ? 'Manage content, AI system, team, and moderate platform activity' : 'Create and manage content for the NDA Aspirants platform'}
        </p>
      </div>

      {isSubAdmin && (
        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertTitle>Sub-Admin Access</AlertTitle>
          <AlertDescription>
            <div className="mt-2 space-y-1">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>You can create and edit quiz questions, current affairs, defense news, SSB articles, and upload PYQs</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>You can review AI-generated content awaiting approval</span>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <span className="ml-6">Note: Content deletion, user management, AI system settings, and review moderation are restricted to main admins</span>
              </p>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="pyqs" className="space-y-6">
        <TabsList className={`grid w-full ${isAdmin ? 'grid-cols-5 lg:grid-cols-9' : 'grid-cols-4 lg:grid-cols-6'}`}>
          <TabsTrigger value="pyqs">PYQs</TabsTrigger>
          {isAdmin && <TabsTrigger value="announcements">Announcements</TabsTrigger>}
          {isAdmin && <TabsTrigger value="ai-content">AI Content</TabsTrigger>}
          <TabsTrigger value="current-affairs">Current Affairs</TabsTrigger>
          <TabsTrigger value="defense-news">Defense News</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="ssb">SSB</TabsTrigger>
          {isAdmin && <TabsTrigger value="news-management">Manage News</TabsTrigger>}
          {isAdmin && <TabsTrigger value="reviews">Reviews</TabsTrigger>}
          {isAdmin && <TabsTrigger value="uccoins">Uccoins</TabsTrigger>}
          {isAdmin && <TabsTrigger value="team">Team</TabsTrigger>}
        </TabsList>

        {/* PYQs Management Tab */}
        <TabsContent value="pyqs" className="space-y-6">
          <PYQUploadForm />

          {/* Existing PYQs List */}
          <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardHeader>
              <CardTitle className="text-2xl text-gold flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Uploaded PYQs ({allPYQs.length})
              </CardTitle>
              <CardDescription className="text-bronze-light">
                Manage existing NDA past year question papers
              </CardDescription>
            </CardHeader>
            <CardContent>
              {allPYQs.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-bronze/50 mx-auto mb-4" />
                  <p className="text-bronze-light">No PYQs uploaded yet. Upload your first question paper above.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {allPYQs.map((pyq) => (
                    <div key={Number(pyq.id)} className="flex items-start justify-between p-4 border border-bronze/30 rounded-lg bg-navy-light/30">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <FileText className="h-5 w-5 text-gold" />
                          <div>
                            <h3 className="font-semibold text-gold">{pyq.subject}</h3>
                            <p className="text-sm text-bronze-light">Year: {Number(pyq.year)}</p>
                          </div>
                        </div>
                        <div className="flex gap-4 text-xs text-bronze/70 mt-2">
                          <span>Size: {formatFileSize(pyq.fileSize)}</span>
                          <span>Downloads: {Number(pyq.downloads)}</span>
                          <span>Uploaded: {formatDate(pyq.timestamp)}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => window.open(pyq.file.getDirectURL(), '_blank')}
                          className="border-bronze/30 text-bronze-light hover:bg-bronze/10"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        {isAdmin && (
                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDeletePYQ(pyq.id)}
                            disabled={deletePYQ.isPending}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Announcements Tab (Admin only) */}
        {isAdmin && (
          <TabsContent value="announcements" className="space-y-6">
            <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
              <CardHeader>
                <CardTitle className="text-2xl text-gold flex items-center gap-2">
                  <Sparkles className="h-6 w-6" />
                  Homepage Announcements
                </CardTitle>
                <CardDescription className="text-bronze-light">
                  Control which announcement banners appear on the homepage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-bronze/30 rounded-lg bg-navy-light/30">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gold mb-1">📚 NDA PYQs Announcement</h3>
                    <p className="text-sm text-bronze-light">
                      Display banner: "NDA PYQs Added — Check the PYQs Section Now!"
                    </p>
                  </div>
                  <Switch
                    checked={heroAnnouncement?.pyqBanner ?? false}
                    onCheckedChange={handleTogglePYQBanner}
                  />
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>About Announcements</AlertTitle>
                  <AlertDescription>
                    <p className="text-sm">
                      Enable the PYQs announcement banner to notify users about newly added question papers. 
                      The banner will appear prominently on the homepage with a call-to-action button.
                    </p>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* AI Content Manager Tab */}
        {isAdmin && (
          <TabsContent value="ai-content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  AI Content Manager
                </CardTitle>
                <CardDescription>Configure automated content updates for news and quizzes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Status Overview */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-2">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-orange-600" />
                        News Auto-Updates
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="auto-news">Enable Auto-Updates</Label>
                        <Switch
                          id="auto-news"
                          checked={aiStatus?.autoUpdateNews ?? false}
                          onCheckedChange={(checked) => handleToggleAutoUpdate('news', checked)}
                        />
                      </div>
                      {aiStatus && aiStatus.lastNewsUpdate > 0 && (
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          Last update: {formatDateTime(aiStatus.lastNewsUpdate)}
                        </div>
                      )}
                      <Badge variant={aiStatus?.autoUpdateNews ? 'default' : 'secondary'}>
                        {aiStatus?.autoUpdateNews ? 'Active' : 'Inactive'}
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-purple-600" />
                        Quiz Auto-Generation
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="auto-quiz">Enable Auto-Generation</Label>
                        <Switch
                          id="auto-quiz"
                          checked={aiStatus?.autoUpdateQuizzes ?? false}
                          onCheckedChange={(checked) => handleToggleAutoUpdate('quizzes', checked)}
                        />
                      </div>
                      {aiStatus && aiStatus.lastQuizUpdate > 0 && (
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          Last update: {formatDateTime(aiStatus.lastQuizUpdate)}
                        </div>
                      )}
                      <Badge variant={aiStatus?.autoUpdateQuizzes ? 'default' : 'secondary'}>
                        {aiStatus?.autoUpdateQuizzes ? 'Active' : 'Inactive'}
                      </Badge>
                    </CardContent>
                  </Card>
                </div>

                {/* Content Queue */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">Content Review Queue</CardTitle>
                        <CardDescription>AI-generated content awaiting approval</CardDescription>
                      </div>
                      {contentQueue.length > 0 && (
                        <Button variant="outline" size="sm" onClick={handleClearQueue}>
                          Clear All
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {contentQueue.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <RefreshCw className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>No content in queue</p>
                        <p className="text-sm">AI-generated content will appear here for review</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {contentQueue.map((item, index) => (
                          <div key={index} className="flex items-start justify-between p-4 border rounded-lg bg-muted/50">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="text-xs">
                                  <Bot className="h-3 w-3 mr-1" />
                                  AI Generated
                                </Badge>
                              </div>
                              <p className="text-sm line-clamp-2">{item}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveFromQueue(index)}
                              disabled={removeFromQueue.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Information Alert */}
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>How AI Content Manager Works</AlertTitle>
                  <AlertDescription>
                    <ul className="mt-2 space-y-1 text-sm list-disc list-inside">
                      <li>AI periodically fetches news from trusted defense and educational sources</li>
                      <li>Content is analyzed and filtered for relevance to NDA preparation</li>
                      <li>Generated content appears in the review queue for admin approval</li>
                      <li>Approved content is automatically published with proper source attribution</li>
                      <li>All AI-generated content is clearly marked for transparency</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="current-affairs">
          <Card>
            <CardHeader>
              <CardTitle>Add Current Affair</CardTitle>
              <CardDescription>Create a new current affairs post for NDA aspirants</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCurrentAffairSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="ca-title">Title</Label>
                  <Input
                    id="ca-title"
                    value={currentAffairForm.title}
                    onChange={(e) => setCurrentAffairForm({ ...currentAffairForm, title: e.target.value })}
                    placeholder="Enter a descriptive title"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ca-category">Category</Label>
                  <Input
                    id="ca-category"
                    value={currentAffairForm.category}
                    onChange={(e) => setCurrentAffairForm({ ...currentAffairForm, category: e.target.value })}
                    placeholder="e.g., Defense, Politics, Economy, International Affairs"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ca-content">Content</Label>
                  <Textarea
                    id="ca-content"
                    value={currentAffairForm.content}
                    onChange={(e) => setCurrentAffairForm({ ...currentAffairForm, content: e.target.value })}
                    rows={6}
                    placeholder="Write detailed content about the current affair..."
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ca-source">Source</Label>
                    <Input
                      id="ca-source"
                      value={currentAffairForm.source}
                      onChange={(e) => setCurrentAffairForm({ ...currentAffairForm, source: e.target.value })}
                      placeholder="e.g., Manual, News Agency"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ca-author">Author</Label>
                    <Input
                      id="ca-author"
                      value={currentAffairForm.author}
                      onChange={(e) => setCurrentAffairForm({ ...currentAffairForm, author: e.target.value })}
                      placeholder="Author name"
                    />
                  </div>
                </div>
                <Button type="submit" disabled={addCurrentAffair.isPending}>
                  {addCurrentAffair.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Current Affair'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="defense-news">
          <Card>
            <CardHeader>
              <CardTitle>Add Defense News</CardTitle>
              <CardDescription>Create a new defense news post with optional image</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleNewsSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="news-title">Title</Label>
                  <Input
                    id="news-title"
                    value={newsForm.title}
                    onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                    placeholder="Enter news headline"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="news-category">Category</Label>
                  <Select value={newsForm.category} onValueChange={(value) => setNewsForm({ ...newsForm, category: value })}>
                    <SelectTrigger id="news-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="India Affairs">India Affairs</SelectItem>
                      <SelectItem value="Defense News">Defense News</SelectItem>
                      <SelectItem value="Army">Army</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="news-summary">Summary</Label>
                  <Textarea
                    id="news-summary"
                    value={newsForm.summary}
                    onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                    rows={4}
                    placeholder="Write a brief summary of the news..."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="news-source">Source</Label>
                  <Input
                    id="news-source"
                    value={newsForm.source}
                    onChange={(e) => setNewsForm({ ...newsForm, source: e.target.value })}
                    placeholder="e.g., Manual, News Agency, AI"
                  />
                </div>
                <div>
                  <Label htmlFor="news-image">Image (Optional)</Label>
                  <Input
                    id="news-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewsForm({ ...newsForm, imageFile: e.target.files?.[0] || null })}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Upload an image to make your news post more engaging</p>
                </div>
                <Button type="submit" disabled={addDefenseNews.isPending}>
                  {addDefenseNews.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Defense News'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz">
          <Card>
            <CardHeader>
              <CardTitle>Add Quiz Question</CardTitle>
              <CardDescription>Create a new quiz question with multiple choice answers</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleQuizSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="quiz-question">Question</Label>
                  <Input
                    id="quiz-question"
                    value={quizForm.question}
                    onChange={(e) => setQuizForm({ ...quizForm, question: e.target.value })}
                    placeholder="Enter the quiz question"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="quiz-category">Category</Label>
                  <Input
                    id="quiz-category"
                    value={quizForm.category}
                    onChange={(e) => setQuizForm({ ...quizForm, category: e.target.value })}
                    placeholder="e.g., general, defense, current-affairs"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="option1">Option 1</Label>
                    <Input
                      id="option1"
                      value={quizForm.option1}
                      onChange={(e) => setQuizForm({ ...quizForm, option1: e.target.value })}
                      placeholder="First option"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="option2">Option 2</Label>
                    <Input
                      id="option2"
                      value={quizForm.option2}
                      onChange={(e) => setQuizForm({ ...quizForm, option2: e.target.value })}
                      placeholder="Second option"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="option3">Option 3</Label>
                    <Input
                      id="option3"
                      value={quizForm.option3}
                      onChange={(e) => setQuizForm({ ...quizForm, option3: e.target.value })}
                      placeholder="Third option"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="option4">Option 4</Label>
                    <Input
                      id="option4"
                      value={quizForm.option4}
                      onChange={(e) => setQuizForm({ ...quizForm, option4: e.target.value })}
                      placeholder="Fourth option"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="correct-answer">Correct Answer</Label>
                  <Select value={quizForm.correctAnswer} onValueChange={(value) => setQuizForm({ ...quizForm, correctAnswer: value })}>
                    <SelectTrigger id="correct-answer">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Option 1</SelectItem>
                      <SelectItem value="1">Option 2</SelectItem>
                      <SelectItem value="2">Option 3</SelectItem>
                      <SelectItem value="3">Option 4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="quiz-source">Source</Label>
                    <Input
                      id="quiz-source"
                      value={quizForm.source}
                      onChange={(e) => setQuizForm({ ...quizForm, source: e.target.value })}
                      placeholder="e.g., Manual, AI"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quiz-creator">Creator</Label>
                    <Input
                      id="quiz-creator"
                      value={quizForm.creator}
                      onChange={(e) => setQuizForm({ ...quizForm, creator: e.target.value })}
                      placeholder="Creator name"
                    />
                  </div>
                </div>
                <Button type="submit" disabled={addQuizQuestion.isPending}>
                  {addQuizQuestion.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Quiz Question'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ssb">
          <Card>
            <CardHeader>
              <CardTitle>Add SSB Article</CardTitle>
              <CardDescription>Create a new SSB preparation article to help aspirants</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSSBSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="ssb-title">Title</Label>
                  <Input
                    id="ssb-title"
                    value={ssbForm.title}
                    onChange={(e) => setSSBForm({ ...ssbForm, title: e.target.value })}
                    placeholder="Enter article title"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ssb-author">Author</Label>
                  <Input
                    id="ssb-author"
                    value={ssbForm.author}
                    onChange={(e) => setSSBForm({ ...ssbForm, author: e.target.value })}
                    placeholder="Author name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ssb-content">Content</Label>
                  <Textarea
                    id="ssb-content"
                    value={ssbForm.content}
                    onChange={(e) => setSSBForm({ ...ssbForm, content: e.target.value })}
                    rows={6}
                    placeholder="Write detailed SSB preparation tips and guidance..."
                    required
                  />
                </div>
                <Button type="submit" disabled={addSSBArticle.isPending}>
                  {addSSBArticle.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add SSB Article'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {isAdmin && (
          <TabsContent value="news-management">
            <Card>
              <CardHeader>
                <CardTitle>Manage Defense News</CardTitle>
                <CardDescription>View and delete defense news posts (Admin only)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {defenseNews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No defense news posts yet</p>
                  ) : (
                    defenseNews.map((news) => (
                      <div key={news.id.toString()} className="flex items-start justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{news.title}</h3>
                            {news.source && news.source.toLowerCase().includes('ai') && (
                              <Badge variant="outline" className="text-xs">
                                <Bot className="h-3 w-3 mr-1" />
                                AI
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{news.summary}</p>
                          <div className="flex gap-2 mt-2">
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{news.category}</span>
                            <span className="text-xs text-muted-foreground">{formatDate(news.timestamp)}</span>
                            {news.source && (
                              <span className="text-xs text-muted-foreground">Source: {news.source}</span>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteNews(news.id)}
                          disabled={deleteDefenseNews.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {isAdmin && (
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle>Moderate Reviews</CardTitle>
                <CardDescription>View and delete inappropriate reviews (Admin only)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No reviews yet</p>
                  ) : (
                    reviews.map((review) => (
                      <div key={review.id.toString()} className="flex items-start justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <User className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">User ID: {review.userId.toString().slice(0, 10)}...</p>
                              <p className="text-xs text-muted-foreground">{formatDate(review.timestamp)}</p>
                            </div>
                          </div>
                          {renderStars(Number(review.rating))}
                          {review.comment && <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>}
                        </div>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteReview(review.id)}
                          disabled={deleteReview.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {isAdmin && (
          <TabsContent value="uccoins">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  Uccoins Management
                </CardTitle>
                <CardDescription>View user coin balances and earning statistics (Admin only)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userCoinBalances.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No users with coin balances yet</p>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {userCoinBalances.map(([principal, balance]) => (
                        <div key={principal.toString()} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900">
                              <Coins className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">User: {principal.toString().slice(0, 20)}...</p>
                              <p className="text-xs text-muted-foreground">Principal ID</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-yellow-700 dark:text-yellow-300">
                              {Number(balance).toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">Uccoins</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {isAdmin && (
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Team Management</CardTitle>
                <CardDescription>Assign and manage sub-admin roles for trusted team members</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Users className="h-4 w-4" />
                  <AlertTitle>Sub-Admin Role Permissions</AlertTitle>
                  <AlertDescription>
                    <div className="mt-2 space-y-2">
                      <p className="font-medium">Sub-Admins can:</p>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Create and edit quiz questions, current affairs, defense news, and SSB articles</li>
                        <li>Upload NDA PYQ PDF files with metadata</li>
                        <li>Review AI-generated content in the queue</li>
                        <li>View AI content status and updates</li>
                      </ul>
                      <p className="font-medium mt-3">Sub-Admins cannot:</p>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Delete any content (including PYQs)</li>
                        <li>Manage AI system settings (toggle auto-updates)</li>
                        <li>Manage user roles or team members</li>
                        <li>Moderate or delete reviews</li>
                        <li>View Uccoins management</li>
                        <li>Control homepage announcements</li>
                      </ul>
                    </div>
                  </AlertDescription>
                </Alert>

                {/* Current Sub-Admins */}
                {subAdmins.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-semibold">Current Sub-Admins</h3>
                    {subAdmins.map((principal) => (
                      <div key={principal.toString()} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Shield className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{principal.toString().slice(0, 30)}...</p>
                            <p className="text-xs text-muted-foreground">Sub-Admin</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRevokeSubAdmin(principal)}
                          disabled={revokeSubAdminRole.isPending}
                        >
                          Revoke Access
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Assign New Sub-Admin */}
                <form onSubmit={handleAssignSubAdmin} className="space-y-4">
                  <div>
                    <Label htmlFor="principal-id">User Principal ID</Label>
                    <div className="flex gap-2">
                      <Input
                        id="principal-id"
                        value={teamForm.principalId}
                        onChange={(e) => setTeamForm({ ...teamForm, principalId: e.target.value })}
                        placeholder="Enter user's principal ID"
                        required
                      />
                      <Button type="button" variant="outline" onClick={handleLookupUser}>
                        Lookup
                      </Button>
                    </div>
                    {userProfileName && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {userProfileName === 'User not found' || userProfileName === 'Invalid Principal ID' 
                          ? userProfileName 
                          : `User: ${userProfileName}`}
                      </p>
                    )}
                  </div>
                  <Button type="submit" disabled={assignSubAdminRole.isPending}>
                    {assignSubAdminRole.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Assigning Role...
                      </>
                    ) : (
                      'Assign Sub-Admin Role'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
