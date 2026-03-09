import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetQuizQuestionsByCategory, useSubmitQuizScore, useGetUserScores } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Trophy, CheckCircle2, XCircle, BarChart3, Calendar, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function QuizPage() {
  const { identity } = useInternetIdentity();
  const [selectedCategory, setSelectedCategory] = useState<string>('general');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const { data: questions = [], isLoading } = useGetQuizQuestionsByCategory(selectedCategory);
  const { data: userScores = [] } = useGetUserScores();
  const submitScore = useSubmitQuizScore();

  const isAuthenticated = !!identity;
  const categories = ['general', 'defense', 'current-affairs'];

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setShowResults(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers, selectedAnswer];
      setAnswers(newAnswers);

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
      } else {
        // Quiz completed
        const score = newAnswers.reduce((acc, answer, index) => {
          return acc + (answer === Number(questions[index].correctAnswer) ? 1 : 0);
        }, 0);

        if (isAuthenticated) {
          submitScore.mutate(BigInt(score));
        }

        setShowResults(true);
      }
    }
  };

  const calculateScore = () => {
    return answers.reduce((acc, answer, index) => {
      return acc + (answer === Number(questions[index].correctAnswer) ? 1 : 0);
    }, 0);
  };

  const score = showResults ? calculateScore() : 0;
  const percentage = showResults && questions.length > 0 ? (score / questions.length) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-lg bg-purple-500/10">
            <Brain className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Practice Quizzes</h1>
            <p className="text-muted-foreground">Test your knowledge and track your progress</p>
          </div>
        </div>
      </div>

      <Tabs value={quizStarted ? 'quiz' : 'categories'} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="categories" disabled={quizStarted}>
            Select Quiz
          </TabsTrigger>
          <TabsTrigger value="quiz" disabled={!quizStarted}>
            Take Quiz
          </TabsTrigger>
        </TabsList>

        {/* Category Selection */}
        <TabsContent value="categories" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Card
                key={category}
                className={`cursor-pointer hover:shadow-lg transition-all ${
                  selectedCategory === category ? 'border-primary border-2' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                <CardHeader>
                  <CardTitle className="capitalize flex items-center justify-between">
                    {category.replace('-', ' ')}
                    {selectedCategory === category && <CheckCircle2 className="h-5 w-5 text-primary" />}
                  </CardTitle>
                  <CardDescription>
                    {isLoading ? (
                      <Skeleton className="h-4 w-24" />
                    ) : (
                      `${questions.length} questions available`
                    )}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Ready to Start?</CardTitle>
              <CardDescription>
                {isLoading
                  ? 'Loading questions...'
                  : questions.length === 0
                    ? 'No questions available in this category yet'
                    : `You'll answer ${questions.length} questions from the ${selectedCategory.replace('-', ' ')} category`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleStartQuiz}
                disabled={isLoading || questions.length === 0}
                className="w-full"
                size="lg"
              >
                Start Quiz
              </Button>
            </CardContent>
          </Card>

          {/* User Scores */}
          {isAuthenticated && userScores.length > 0 && (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Your Recent Scores</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userScores.slice(0, 5).map((scoreEntry) => (
                    <div key={Number(scoreEntry.id)} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div className="flex items-center space-x-3">
                        <Trophy className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                        <span className="font-semibold">Score: {Number(scoreEntry.score)}</span>
                      </div>
                      <span className="text-sm text-muted-foreground flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(Number(scoreEntry.timestamp) / 1000000).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Quiz Taking */}
        <TabsContent value="quiz" className="space-y-6">
          {!showResults ? (
            <>
              {/* Progress */}
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Question {currentQuestionIndex + 1} of {questions.length}
                      </span>
                      <span className="font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Question */}
              {currentQuestion && (
                <Card className="max-w-3xl mx-auto">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="secondary" className="capitalize">
                        {currentQuestion.category}
                      </Badge>
                      {currentQuestion.source && currentQuestion.source.toLowerCase().includes('ai') && (
                        <Badge variant="outline" className="text-xs">
                          <Bot className="h-3 w-3 mr-1" />
                          AI Generated
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(index)}
                          className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                            selectedAnswer === index
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                selectedAnswer === index ? 'border-primary bg-primary' : 'border-muted-foreground'
                              }`}
                            >
                              {selectedAnswer === index && <CheckCircle2 className="h-4 w-4 text-primary-foreground" />}
                            </div>
                            <span className="flex-1">{option}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <Button onClick={handleNextQuestion} disabled={selectedAnswer === null} className="w-full" size="lg">
                      {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            /* Results */
            <div className="max-w-3xl mx-auto space-y-6">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Trophy className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
                  <CardDescription>Here's how you performed</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="text-5xl font-bold text-primary">
                      {score}/{questions.length}
                    </div>
                    <div className="text-muted-foreground">
                      {percentage.toFixed(0)}% Correct
                    </div>
                  </div>

                  <Progress value={percentage} className="h-3" />

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <div className="flex items-center justify-center space-x-2 text-green-600 dark:text-green-400">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-semibold">{score} Correct</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                      <div className="flex items-center justify-center space-x-2 text-red-600 dark:text-red-400">
                        <XCircle className="h-5 w-5" />
                        <span className="font-semibold">{questions.length - score} Incorrect</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setQuizStarted(false);
                      setShowResults(false);
                      setCurrentQuestionIndex(0);
                      setAnswers([]);
                      setSelectedAnswer(null);
                    }}
                    className="w-full"
                    size="lg"
                  >
                    Take Another Quiz
                  </Button>
                </CardContent>
              </Card>

              {/* Answer Review */}
              <Card>
                <CardHeader>
                  <CardTitle>Answer Review</CardTitle>
                  <CardDescription>Review your answers and correct solutions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {questions.map((question, index) => {
                    const userAnswer = answers[index];
                    const correctAnswer = Number(question.correctAnswer);
                    const isCorrect = userAnswer === correctAnswer;

                    return (
                      <div key={Number(question.id)} className="p-4 rounded-lg border space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-medium mb-2">
                              {index + 1}. {question.question}
                            </div>
                            <div className="space-y-1 text-sm">
                              <div className={`flex items-center space-x-2 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                <span>Your answer: {question.options[userAnswer]}</span>
                              </div>
                              {!isCorrect && (
                                <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                                  <CheckCircle2 className="h-4 w-4" />
                                  <span>Correct answer: {question.options[correctAnswer]}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <Badge variant={isCorrect ? 'default' : 'destructive'}>
                            {isCorrect ? 'Correct' : 'Incorrect'}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
