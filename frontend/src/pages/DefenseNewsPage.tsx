import { useState } from 'react';
import { useGetAllDefenseNews, useGetDefenseNewsByCategory } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Newspaper, Calendar, Filter, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DefenseNewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: allNews = [], isLoading: allLoading } = useGetAllDefenseNews();
  const { data: categoryNews = [], isLoading: categoryLoading } = useGetDefenseNewsByCategory(selectedCategory);

  const displayNews = selectedCategory === 'all' ? allNews : categoryNews;
  const isLoading = selectedCategory === 'all' ? allLoading : categoryLoading;

  const categories = [
    { value: 'all', label: 'All News' },
    { value: 'India Affairs', label: 'India Affairs' },
    { value: 'Defense News', label: 'Defense News' },
    { value: 'Army', label: 'Army' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-lg bg-orange-500/10">
            <Newspaper className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Defense News</h1>
            <p className="text-muted-foreground">Latest updates on Indian defense, army, and national affairs</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center space-x-4">
        <Filter className="h-5 w-5 text-muted-foreground" />
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            {categories.map((cat) => (
              <TabsTrigger key={cat.value} value={cat.value}>
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* News Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <Skeleton className="aspect-video w-full" />
              <CardHeader>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : displayNews.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center space-y-4">
            <Newspaper className="h-16 w-16 text-muted-foreground" />
            <div>
              <h3 className="text-xl font-semibold mb-2">No News Available</h3>
              <p className="text-muted-foreground">
                {selectedCategory === 'all'
                  ? 'No defense news has been published yet.'
                  : `No news available in the ${selectedCategory} category.`}
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayNews.map((news) => (
            <Card key={Number(news.id)} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              {news.image && (
                <div className="aspect-video w-full overflow-hidden bg-muted">
                  <img
                    src={news.image.getDirectURL()}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {news.category}
                    </Badge>
                    {news.source && news.source.toLowerCase().includes('ai') && (
                      <Badge variant="outline" className="text-xs">
                        <Bot className="h-3 w-3 mr-1" />
                        AI
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(Number(news.timestamp) / 1000000).toLocaleDateString()}
                  </div>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                  {news.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">{news.summary}</p>
                {news.source && (
                  <p className="text-xs text-muted-foreground mt-2">Source: {news.source}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* News Count */}
      {!isLoading && displayNews.length > 0 && (
        <div className="text-center text-sm text-muted-foreground">
          Showing {displayNews.length} {displayNews.length === 1 ? 'article' : 'articles'}
          {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        </div>
      )}
    </div>
  );
}
