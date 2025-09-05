import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ImprovePrompt } from "@/components/ui/improve-prompt";
import { MessageCircle, Send, Bot, User, Phone, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'consultant';
  message: string;
  timestamp: string;
  isTyping?: boolean;
}

interface ConsultationSession {
  id: string;
  messages: ChatMessage[];
  createdAt: string;
  topic: string;
}

const quickQuestions = [
  "Bagaimana cara meningkatkan penjualan online?",
  "Strategi marketing untuk UMKM?",
  "Tips mengelola cash flow bisnis?",
  "Cara membangun brand awareness?",
  "Manajemen tim yang efektif?",
  "Diversifikasi produk yang aman?"
];

const consultantResponses = {
  "marketing": [
    "Untuk meningkatkan marketing UMKM, fokus pada:",
    "1. Digital marketing dengan budget terbatas",
    "2. Content marketing yang autentik",
    "3. Social media engagement yang konsisten",
    "4. Kolaborasi dengan micro-influencer lokal",
    "5. Customer referral program"
  ],
  "sales": [
    "Strategi meningkatkan penjualan:",
    "1. Analisis customer journey yang detail",
    "2. Optimasi conversion funnel",
    "3. Cross-selling dan up-selling",
    "4. Customer retention program",
    "5. A/B testing untuk produk/layanan"
  ],
  "finance": [
    "Manajemen keuangan UMKM yang sehat:",
    "1. Pisahkan rekening bisnis dan personal",
    "2. Buat proyeksi cash flow 3-6 bulan",
    "3. Monitor margin per produk/layanan",
    "4. Siapkan dana darurat minimal 3 bulan operasional",
    "5. Investasi bertahap sesuai ROI"
  ],
  "default": [
    "Terima kasih atas pertanyaan Anda. Sebagai konsultan AI, saya siap membantu dengan:",
    "• Strategi bisnis dan pengembangan",
    "• Marketing dan branding",
    "• Manajemen keuangan",
    "• Operasional dan tim",
    "• Analisis pasar dan kompetitor",
    "",
    "Silakan jelaskan lebih detail tantangan yang Anda hadapi?"
  ]
};

export const BusinessConsultant = ({ onBack }: { onBack: () => void }) => {
  const { toast } = useToast();
  const [currentInput, setCurrentInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      type: 'ai',
      message: 'Selamat datang di Konsultan UMKM AI! 👋\n\nSaya siap membantu Anda dengan berbagai pertanyaan bisnis. Apa yang ingin Anda konsultasikan hari ini?',
      timestamp: new Date().toISOString()
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [sessions] = useState<ConsultationSession[]>([]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getAIResponse = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('marketing') || lowerMessage.includes('promosi') || lowerMessage.includes('iklan')) {
      return consultantResponses.marketing;
    } else if (lowerMessage.includes('penjualan') || lowerMessage.includes('sales') || lowerMessage.includes('omzet')) {
      return consultantResponses.sales;
    } else if (lowerMessage.includes('keuangan') || lowerMessage.includes('uang') || lowerMessage.includes('modal') || lowerMessage.includes('cash flow')) {
      return consultantResponses.finance;
    } else {
      return consultantResponses.default;
    }
  };

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const aiResponses = getAIResponse(message);
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        message: aiResponses.join('\n'),
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);

      // Save to localStorage
      const consultation = {
        userMessage,
        aiMessage,
        timestamp: new Date().toISOString()
      };
      
      const savedConsultations = JSON.parse(localStorage.getItem('bukaBisnis_consultations') || '[]');
      localStorage.setItem('bukaBisnis_consultations', JSON.stringify([consultation, ...savedConsultations]));
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  const contactConsultant = () => {
    toast({
      title: "Fitur Segera Hadir",
      description: "Koneksi dengan konsultan manusia akan segera tersedia",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" onClick={onBack}>
            ← Kembali
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center space-x-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              <span>Konsultan UMKM AI</span>
            </h1>
            <p className="text-muted-foreground">Chat dengan AI konsultan bisnis 24/7</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <ImprovePrompt 
            currentFeature="Business Consultant" 
            onImprove={(prompt) => console.log('Improving Business Consultant:', prompt)}
          />
          <Button variant="secondary" onClick={contactConsultant}>
            <Phone className="h-4 w-4 mr-2" />
            Hubungi Konsultan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Area */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Konsultasi Chat</span>
              <Badge variant="secondary" className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Online</span>
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages */}
            <ScrollArea className="h-96 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start space-x-2 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`p-2 rounded-full ${msg.type === 'user' ? 'bg-primary' : 'bg-secondary'}`}>
                        {msg.type === 'user' ? (
                          <User className="h-4 w-4 text-primary-foreground" />
                        ) : (
                          <Bot className="h-4 w-4 text-secondary-foreground" />
                        )}
                      </div>
                      <div className={`p-3 rounded-lg ${
                        msg.type === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted'
                      }`}>
                        <p className="text-sm whitespace-pre-line">{msg.message}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="p-2 rounded-full bg-secondary">
                        <Bot className="h-4 w-4 text-secondary-foreground" />
                      </div>
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Input
                  placeholder="Ketik pertanyaan Anda..."
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage(currentInput)}
                  disabled={isTyping}
                />
                <Button 
                  variant="hero"
                  onClick={() => sendMessage(currentInput)}
                  disabled={isTyping || !currentInput.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Questions Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Sparkles className="h-5 w-5" />
                <span>Pertanyaan Cepat</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className="w-full text-left h-auto p-2 text-xs justify-start"
                  onClick={() => handleQuickQuestion(question)}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Topik Populer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Badge variant="outline">Digital Marketing</Badge>
              <Badge variant="outline">Cash Flow</Badge>
              <Badge variant="outline">Customer Acquisition</Badge>
              <Badge variant="outline">Team Management</Badge>
              <Badge variant="outline">Business Growth</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};