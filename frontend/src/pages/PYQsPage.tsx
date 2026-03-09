import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAllPYQs, useDownloadPYQ, useSearchPYQs, useGetPYQsByYear } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Search, FileText, Calendar, BookOpen, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function PYQsPage() {
  const { identity } = useInternetIdentity();
  const { data: allPYQs, isLoading } = useGetAllPYQs();
  const downloadPYQMutation = useDownloadPYQ();
  const searchPYQsMutation = useSearchPYQs();
  const getPYQsByYearMutation = useGetPYQsByYear();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [filteredPYQs, setFilteredPYQs] = useState<typeof allPYQs>(undefined);

  const isAuthenticated = !!identity;

  // Get unique years from PYQs
  const availableYears = allPYQs
    ? Array.from(new Set(allPYQs.map((pyq) => Number(pyq.year)))).sort((a, b) => b - a)
    : [];

  const displayPYQs = filteredPYQs || allPYQs || [];

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setFilteredPYQs(undefined);
      return;
    }

    try {
      const results = await searchPYQsMutation.mutateAsync(searchTerm);
      setFilteredPYQs(results);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const handleYearFilter = async (year: string) => {
    setSelectedYear(year);
    if (year === 'all') {
      setFilteredPYQs(undefined);
      return;
    }

    try {
      const results = await getPYQsByYearMutation.mutateAsync(BigInt(year));
      setFilteredPYQs(results);
    } catch (error) {
      console.error('Filter failed:', error);
    }
  };

  const handleDownload = async (id: bigint, subject: string, year: bigint) => {
    try {
      const blob = await downloadPYQMutation.mutateAsync(id);
      const url = blob.getDirectURL();
      
      // Open in new tab for viewing/downloading
      window.open(url, '_blank');
      
      toast.success(`Downloading ${subject} ${year} PYQ`);
    } catch (error: any) {
      toast.error(`Failed to download: ${error.message}`);
    }
  };

  const formatFileSize = (bytes: bigint): string => {
    const mb = Number(bytes) / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const formatDate = (timestamp: bigint): string => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-navy-dark via-navy to-navy-light py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-bronze/10 border-2 border-bronze/30">
                  <FileText className="h-12 w-12 text-gold" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold text-gold">NDA Past Year Questions</CardTitle>
              <CardDescription className="text-bronze-light text-lg">
                Access 10 years of NDA question papers
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-bronze-light">
                Please log in to access NDA Past Year Question Papers. Only authenticated aspirants can view and download these valuable resources.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="metallic-button text-white" size="lg">
                  Login to Access PYQs
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy-dark via-navy to-navy-light py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img 
              src="/assets/generated/nda-pyq-cover.dim_400x300.png" 
              alt="NDA PYQs" 
              className="h-32 w-auto rounded-lg shadow-metallic emblem-glow"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gold mb-4">
            NDA Past Year Questions
          </h1>
          <p className="text-xl text-bronze-light max-w-3xl mx-auto">
            Access comprehensive collection of NDA question papers from the past 10 years. Practice with authentic exam papers to boost your preparation.
          </p>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 metallic-edge bg-navy-dark/90 border-bronze/30">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Search by subject (e.g., Mathematics, GAT)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="bg-navy-light/50 border-bronze/30 text-bronze-light placeholder:text-bronze/50"
                />
                <Button
                  onClick={handleSearch}
                  className="metallic-button text-white"
                  disabled={searchPYQsMutation.isPending}
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              <Select value={selectedYear} onValueChange={handleYearFilter}>
                <SelectTrigger className="w-full md:w-48 bg-navy-light/50 border-bronze/30 text-bronze-light">
                  <SelectValue placeholder="Filter by year" />
                </SelectTrigger>
                <SelectContent className="bg-navy-dark border-bronze/30">
                  <SelectItem value="all" className="text-bronze-light hover:text-gold">All Years</SelectItem>
                  {availableYears.map((year) => (
                    <SelectItem key={year} value={year.toString()} className="text-bronze-light hover:text-gold">
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardContent className="pt-6 text-center">
              <FileText className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-3xl font-bold text-gold">{displayPYQs.length}</p>
              <p className="text-bronze-light">Question Papers</p>
            </CardContent>
          </Card>
          <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardContent className="pt-6 text-center">
              <Calendar className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-3xl font-bold text-gold">{availableYears.length}</p>
              <p className="text-bronze-light">Years Covered</p>
            </CardContent>
          </Card>
          <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardContent className="pt-6 text-center">
              <TrendingUp className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-3xl font-bold text-gold">
                {displayPYQs.reduce((sum, pyq) => sum + Number(pyq.downloads), 0)}
              </p>
              <p className="text-bronze-light">Total Downloads</p>
            </CardContent>
          </Card>
        </div>

        {/* PYQs Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-gold border-r-transparent"></div>
            <p className="mt-4 text-bronze-light">Loading question papers...</p>
          </div>
        ) : displayPYQs.length === 0 ? (
          <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
            <CardContent className="py-12 text-center">
              <BookOpen className="h-16 w-16 text-bronze/50 mx-auto mb-4" />
              <p className="text-xl text-bronze-light">
                {searchTerm || selectedYear !== 'all' 
                  ? 'No question papers found matching your criteria.' 
                  : 'No question papers available yet. Check back soon!'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPYQs.map((pyq) => (
              <Card key={Number(pyq.id)} className="metallic-edge bg-navy-dark/90 border-bronze/30 hover:border-gold/50 transition-all group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-gold group-hover:text-gold/90 transition-colors">
                        {pyq.subject}
                      </CardTitle>
                      <CardDescription className="text-bronze-light mt-1">
                        NDA Examination {Number(pyq.year)}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="border-bronze/50 text-bronze-light">
                      {Number(pyq.year)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-bronze-light">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>{formatFileSize(pyq.fileSize)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      <span>{Number(pyq.downloads)} downloads</span>
                    </div>
                  </div>
                  <div className="text-xs text-bronze/70">
                    Uploaded: {formatDate(pyq.timestamp)}
                  </div>
                  <Button
                    onClick={() => handleDownload(pyq.id, pyq.subject, pyq.year)}
                    disabled={downloadPYQMutation.isPending}
                    className="w-full metallic-button text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {downloadPYQMutation.isPending ? 'Downloading...' : 'Download PDF'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Info Section */}
        <Card className="mt-12 metallic-edge bg-navy-dark/90 border-bronze/30">
          <CardHeader>
            <CardTitle className="text-2xl text-gold">About NDA PYQs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-bronze-light">
            <p>
              Past Year Question Papers (PYQs) are one of the most valuable resources for NDA exam preparation. 
              They help you understand the exam pattern, difficulty level, and frequently asked topics.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-bronze/10 flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-gold" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gold mb-1">Comprehensive Coverage</h3>
                  <p className="text-sm">Access question papers from the past 10 years covering all subjects.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-bronze/10 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-gold" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gold mb-1">Track Your Progress</h3>
                  <p className="text-sm">Practice with authentic papers to improve your exam readiness.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
