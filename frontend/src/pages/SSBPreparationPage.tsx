import { useGetSSBArticles } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Target, User, BookOpen } from 'lucide-react';

export default function SSBPreparationPage() {
  const { data: articles = [], isLoading } = useGetSSBArticles();

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-lg bg-green-500/10">
            <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">SSB Preparation</h1>
            <p className="text-muted-foreground">Expert tips and strategies for Services Selection Board interviews</p>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden h-64 md:h-80">
        <img
          src="/assets/generated/ssb-interview.dim_500x300.jpg"
          alt="SSB Interview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
          <div className="p-6 space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Master Your SSB Interview</h2>
            <p className="text-white/90">Comprehensive guides and preparation strategies</p>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Preparation Articles</h2>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-32 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="space-y-3">
              <BookOpen className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="text-xl font-semibold">No articles available yet</h3>
              <p className="text-muted-foreground">SSB preparation articles will be added soon</p>
            </div>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Card key={Number(article.id)} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-3">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">By {article.author}</span>
                  </div>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{article.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Additional Resources */}
      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span>Key Focus Areas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Officer Like Qualities (OLQs)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Psychological Tests (TAT, WAT, SRT)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Group Testing Officer (GTO) Tasks</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Personal Interview Preparation</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span>Preparation Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Stay updated with current affairs</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Practice self-awareness exercises</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Develop leadership qualities</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Maintain physical fitness</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
