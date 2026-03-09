import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, Bot, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const AI_RESPONSES: Record<string, string> = {
  syllabus: "The defense exam syllabus includes Mathematics and General Ability Test (GAT). Mathematics covers Algebra, Matrices, Trigonometry, Analytical Geometry, Differential Calculus, Integral Calculus, Vector Algebra, Statistics and Probability. GAT includes English, Physics, Chemistry, General Science, History, Geography, and Current Affairs.",
  'exam dates': "Defense exams are conducted twice a year by UPSC, typically in April and September. The exact dates are announced on the official UPSC website. Stay updated through our Current Affairs section for the latest notifications!",
  'ssb tips': "Key SSB preparation tips: 1) Work on your communication skills and confidence. 2) Stay updated with current affairs and defense news. 3) Practice group discussions and public speaking. 4) Maintain physical fitness. 5) Be honest and authentic during interviews. Check our SSB Preparation section for detailed guides!",
  'platform usage': "Welcome to UpcomingChat 🔴! You can: 1) Browse daily current affairs and defense news. 2) Take quizzes to test your knowledge. 3) Access SSB preparation materials. 4) Submit reviews to help us improve. 5) Login to track your quiz scores and personalized experience.",
  hello: "Hello! I'm Upcomingchat AI Support, here to help UpcomingChat 🔴 aspirants like you! Ask me about exam syllabus, dates, SSB preparation, or how to use this platform.",
  help: "I can help you with: Defense exam syllabus, exam dates, SSB preparation tips, platform usage, and general defense-related queries. Just type your question!",
  default: "I'm here to help with defense-related questions! You can ask me about: exam syllabus, exam dates, SSB preparation tips, or how to use this platform. For specific queries, please contact our admin team.",
};

export default function CustomerSupportPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Assistant, here to help UpcomingChat 🔴 aspirants! 👋\n\nI can answer questions about:\n• Defense exam syllabus\n• Exam dates and schedules\n• SSB preparation tips\n• Platform usage\n\nHow can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return AI_RESPONSES.hello;
    }
    if (lowerMessage.includes('syllabus') || lowerMessage.includes('subjects') || lowerMessage.includes('topics')) {
      return AI_RESPONSES.syllabus;
    }
    if (lowerMessage.includes('exam date') || lowerMessage.includes('when') || lowerMessage.includes('schedule')) {
      return AI_RESPONSES['exam dates'];
    }
    if (lowerMessage.includes('ssb') || lowerMessage.includes('interview') || lowerMessage.includes('preparation')) {
      return AI_RESPONSES['ssb tips'];
    }
    if (
      lowerMessage.includes('platform') ||
      lowerMessage.includes('website') ||
      lowerMessage.includes('how to use') ||
      lowerMessage.includes('features')
    ) {
      return AI_RESPONSES['platform usage'];
    }
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return AI_RESPONSES.help;
    }

    return AI_RESPONSES.default;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img
            src="/assets/generated/customer-support-icon-transparent.dim_64x64.png"
            alt="Customer Support"
            className="h-16 w-16"
          />
          <h1 className="text-4xl font-bold">Customer Support</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Get instant answers from Upcomingchat AI Support
        </p>
      </div>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Upcomingchat AI Support</CardTitle>
              <CardDescription>Online • Ready to help</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-0 overflow-hidden">
          <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'bot' ? 'bg-primary/10' : 'bg-secondary'
                    }`}
                  >
                    {message.sender === 'bot' ? (
                      <Bot className="h-5 w-5 text-primary" />
                    ) : (
                      <User className="h-5 w-5" />
                    )}
                  </div>
                  <div
                    className={`flex flex-col max-w-[75%] ${message.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`rounded-lg px-4 py-2 ${
                        message.sender === 'bot'
                          ? 'bg-muted text-foreground'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      <p className="whitespace-pre-line">{message.text}</p>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1">{formatTime(message.timestamp)}</span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>

        <div className="border-t p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your question here..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!inputMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>

      {/* Quick Help Section */}
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Ask about defense exam syllabus and topics</li>
              <li>• Get information on exam dates</li>
              <li>• Learn SSB preparation strategies</li>
              <li>• Understand platform features</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Need More Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Join our Telegram community for direct support and discussions with fellow aspirants!
            </p>
            <Button variant="outline" className="w-full" asChild>
              <a href="https://t.me/Upcommingchat" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 mr-2" />
                Join Telegram Group
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
