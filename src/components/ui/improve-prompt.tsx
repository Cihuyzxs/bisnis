import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sparkles, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImprovePromptProps {
  currentFeature: string;
  onImprove: (newPrompt: string) => void;
}

export const ImprovePrompt = ({ currentFeature, onImprove }: ImprovePromptProps) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      onImprove(prompt);
      
      // Save improved prompt to localStorage
      const improvedPrompts = JSON.parse(localStorage.getItem('bukaBisnis_improvedPrompts') || '[]');
      const newImprovedPrompt = {
        feature: currentFeature,
        originalPrompt: getCurrentFeaturePrompt(currentFeature),
        improvedPrompt: prompt,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('bukaBisnis_improvedPrompts', JSON.stringify([newImprovedPrompt, ...improvedPrompts]));

      toast({
        title: "Prompt Berhasil Diperbaiki!",
        description: `Fitur ${currentFeature} telah dioptimalkan sesuai permintaan Anda.`,
      });

      setPrompt("");
      setIsOpen(false);
      setIsProcessing(false);
    }, 2000);
  };

  const getCurrentFeaturePrompt = (feature: string) => {
    const prompts = {
      "Logo Generator": "Buatkan logo untuk brand dengan customizable style, warna, dan preferensi industri",
      "Company Review": "Analisis bisnis mendalam dengan insight, kekuatan, kelemahan, dan rekomendasi strategis",
      "Business Consultant": "Konsultan bisnis AI 24/7 dengan chat interface dan quick questions",
      "UMKM Gallery": "Galeri penggiat UMKM dengan profil, pencapaian, dan fitur hubungi mentor"
    };
    return prompts[feature as keyof typeof prompts] || "Default feature prompt";
  };

  const getExamplePrompts = (feature: string) => {
    const examples = {
      "Logo Generator": [
        "Tambahkan fitur preview logo dalam berbagai mockup (business card, letterhead, website)",
        "Buat variasi logo dengan format SVG untuk scalability yang lebih baik",
        "Tambahkan opsi export dalam berbagai format (PNG, JPG, SVG, PDF)"
      ],
      "Company Review": [
        "Tambahkan analisis kompetitor dan positioning di pasar",
        "Buat scorecard visual dengan rating untuk setiap aspek bisnis",
        "Tambahkan rekomendasi timeline implementasi untuk setiap saran"
      ],
      "Business Consultant": [
        "Tambahkan fitur voice chat untuk konsultasi yang lebih personal",
        "Buat sistem appointment booking dengan konsultan spesialis",
        "Tambahkan library case study sesuai industri pengguna"
      ],
      "UMKM Gallery": [
        "Tambahkan filter berdasarkan lokasi dan skala bisnis",
        "Buat fitur story timeline perjalanan bisnis setiap mentor",
        "Tambahkan rating dan review dari mentee sebelumnya"
      ]
    };
    return examples[feature as keyof typeof examples] || [];
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
          <Sparkles className="h-4 w-4 mr-2" />
          Improve Prompt
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <span>Improve {currentFeature}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Prompt Saat Ini</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {getCurrentFeaturePrompt(currentFeature)}
              </p>
            </CardContent>
          </Card>

          <div>
            <label className="text-sm font-medium mb-2 block">
              Deskripsikan perbaikan yang diinginkan:
            </label>
            <Textarea
              placeholder={`Contoh: Tambahkan fitur ekspor dalam format PDF, atau buat analisis yang lebih detail dengan grafik interaktif...`}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="mb-3"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">💡 Contoh Perbaikan untuk {currentFeature}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {getExamplePrompts(currentFeature).map((example, index) => (
                <div 
                  key={index}
                  className="text-xs text-muted-foreground p-2 bg-muted rounded cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => setPrompt(example)}
                >
                  • {example}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Batal
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!prompt.trim() || isProcessing}
            >
              {isProcessing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Improve Feature
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};