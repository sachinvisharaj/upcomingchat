import { useState } from 'react';
import { useGetCurrentAffairs } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, Calendar, Filter, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function CurrentAffairsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: allAffairs = [], isLoading } = useGetCurrentAffairs();

  const categories = ['all', 'defense', 'general', 'international', 'national', 'science'];

  const filteredAffairs =
    selectedCategory === 'all'
      ? allAffairs
      : allAffairs.filter((affair) => affair.category.toLowerCase() === selectedCategory);

  const searchedAffairs = filteredAffairs.filter(
    (affair) =>
      affair.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      affair.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-lg bg-primary/10">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Current Affairs</h1>
            <p className="text-muted-foreground">Stay updated with the latest defense and general knowledge news</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search current affairs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="capitalize">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6 space-y-6">
          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2 mt-2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : searchedAffairs.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="space-y-3">
                <Filter className="h-12 w-12 mx-auto text-muted-foreground" />
                <h3 className="text-xl font-semibold">No articles found</h3>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? 'Try adjusting your search query'
                    : 'No current affairs available in this category yet'}
                </p>
              </div>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {searchedAffairs.map((affair) => (
                <Card key={Number(affair.id)} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="capitalize">
                          {affair.category}
                        </Badge>
                        {affair.source && affair.source.toLowerCase().includes('ai') && (
                          <Badge variant="outline" className="text-xs">
                            <Bot className="h-3 w-3 mr-1" />
                            AI
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(Number(affair.date) / 1000000).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{affair.title}</CardTitle>
                    {affair.author && (
                      <p className="text-xs text-muted-foreground">By {affair.author}</p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{affair.content}</p>
                    {affair.source && (
                      <p className="text-xs text-muted-foreground mt-3">Source: {affair.source}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
