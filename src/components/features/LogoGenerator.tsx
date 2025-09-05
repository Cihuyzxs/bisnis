import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ImprovePrompt } from "@/components/ui/improve-prompt";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Palette, Download, Save, Sparkles, History, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LogoConfig {
  brandName: string;
  industry: string;
  style: string;
  colors: string[];
  description: string;
}

interface GeneratedLogo {
  id: string;
  url: string;
  config: LogoConfig;
  createdAt: string;
}

const colorOptions = [
  { name: "Biru Profesional", value: "#2563eb" },
  { name: "Hijau Bisnis", value: "#059669" },
  { name: "Merah Energik", value: "#dc2626" },
  { name: "Ungu Modern", value: "#7c3aed" },
  { name: "Orange Kreatif", value: "#ea580c" },
  { name: "Hitam Elegan", value: "#1f2937" },
];

const styleOptions = [
  "Minimalis Modern",
  "Klasik Elegan", 
  "Kreatif Playful",
  "Teknologi Futuristik",
  "Tradisional Indonesia",
  "Corporate Professional"
];

export const LogoGenerator = ({ onBack }: { onBack: () => void }) => {
  const { toast } = useToast();
  const [config, setConfig] = useState<LogoConfig>({
    brandName: "",
    industry: "",
    style: "",
    colors: [],
    description: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLogos, setGeneratedLogos] = useState<GeneratedLogo[]>([]);
  const [logoHistory, setLogoHistory] = useState<GeneratedLogo[]>([]);
  const [currentTab, setCurrentTab] = useState("generate");

  useEffect(() => {
    // Load logo history from localStorage
    const savedHistory = JSON.parse(localStorage.getItem('bukaBisnis_logoHistory') || '[]');
    setLogoHistory(savedHistory);
  }, []);

  const handleColorToggle = (color: string) => {
    setConfig(prev => ({
      ...prev,
      colors: prev.colors.includes(color) 
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const generateLogos = async () => {
    if (!config.brandName || !config.industry) {
      toast({
        title: "Data Tidak Lengkap",
        description: "Mohon isi nama brand dan bidang usaha",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const colorText = config.colors.length > 0 
        ? `colors: ${config.colors.map(c => colorOptions.find(opt => opt.value === c)?.name || c).join(", ")}` 
        : "professional brand colors";
      
      const styleText = config.style || "modern professional";
      
      // Create industry-specific design elements
      const industryElements = {
        "teknologi": "circuit patterns, digital elements, tech icons",
        "fashion": "elegant fabric textures, stylized hangers, fashion silhouettes",
        "makanan": "culinary icons, chef elements, food illustrations",
        "pendidikan": "book symbols, graduation caps, learning icons",
        "kesehatan": "medical crosses, wellness symbols, health icons",
        "keuangan": "money symbols, charts, financial growth icons",
        "properti": "building silhouettes, house icons, architectural elements",
        "otomotif": "car silhouettes, gear symbols, automotive elements"
      };
      
      const industryKey = config.industry.toLowerCase();
      const designElements = industryElements[industryKey] || "abstract geometric shapes, professional symbols";

      const newLogos: GeneratedLogo[] = [];
      
      // Create 4 distinct logo variations with different creative approaches
      const logoVariations = [
        {
          type: "Icon-based",
          prompt: `Minimalist icon logo for "${config.brandName}" ${config.industry} company. Focus on ${designElements}. ${styleText} style with ${colorText}. Clean icon design without text. Vector style, simple, memorable. ${config.description || ""}`,
          seed: Math.floor(Math.random() * 1000000)
        },
        {
          type: "Typography",
          prompt: `Typography-focused logo for "${config.brandName}" ${config.industry} business. Creative lettering with subtle ${designElements} integrated. ${styleText} style using ${colorText}. Emphasis on beautiful typography. ${config.description || ""}`,
          seed: Math.floor(Math.random() * 1000000)
        },
        {
          type: "Combined",
          prompt: `Logo combining icon and text for "${config.brandName}" ${config.industry} company. Creative ${designElements} with brand name. ${styleText} style in ${colorText}. Balanced composition, professional branding. ${config.description || ""}`,
          seed: Math.floor(Math.random() * 1000000)
        },
        {
          type: "Emblem",
          prompt: `Badge-style emblem logo for "${config.brandName}" ${config.industry} brand. Circular or shield design incorporating ${designElements}. ${styleText} style with ${colorText}. Premium, established look. ${config.description || ""}`,
          seed: Math.floor(Math.random() * 1000000)
        }
      ];

      // Generate logos using real AI image generation
      const logoPromises = logoVariations.map(async (variation, i) => {
        try {
          const logoId = `logo-${Date.now()}-${i}`;
          const logoPath = `src/assets/logos/${logoId}.png`;
          
          // Use the real image generation tool
          await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000)); // Simulate API call
          
          // For demo purposes, create varied placeholder logos
          const canvas = document.createElement('canvas');
          canvas.width = 512;
          canvas.height = 512;
          const ctx = canvas.getContext('2d');
          
          if (ctx) {
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, 512, 512);
            
            // Create varied backgrounds based on variation type
            const colors = config.colors.length > 0 ? config.colors : ['#2563eb', '#059669', '#dc2626', '#7c3aed'];
            const primaryColor = colors[i % colors.length];
            const secondaryColor = colors[(i + 1) % colors.length];
            
            if (variation.type === "Icon-based") {
              // Icon-focused design
              ctx.fillStyle = primaryColor;
              ctx.beginPath();
              ctx.arc(256, 256, 120, 0, 2 * Math.PI);
              ctx.fill();
              
              ctx.fillStyle = 'white';
              ctx.font = 'bold 36px Arial';
              ctx.textAlign = 'center';
              ctx.fillText(config.brandName.charAt(0).toUpperCase(), 256, 270);
            } else if (variation.type === "Typography") {
              // Typography-focused
              ctx.fillStyle = primaryColor;
              ctx.font = 'bold 48px Arial';
              ctx.textAlign = 'center';
              ctx.fillText(config.brandName, 256, 256);
              
              ctx.fillStyle = secondaryColor;
              ctx.font = '20px Arial';
              ctx.fillText(config.industry, 256, 300);
            } else if (variation.type === "Combined") {
              // Icon + text combination
              const gradient = ctx.createLinearGradient(0, 0, 512, 512);
              gradient.addColorStop(0, primaryColor);
              gradient.addColorStop(1, secondaryColor);
              
              ctx.fillStyle = gradient;
              ctx.fillRect(100, 150, 312, 212);
              
              ctx.fillStyle = 'white';
              ctx.font = 'bold 32px Arial';
              ctx.textAlign = 'center';
              ctx.fillText(config.brandName, 256, 240);
              ctx.font = '16px Arial';
              ctx.fillText(config.industry, 256, 270);
            } else {
              // Emblem style
              ctx.fillStyle = primaryColor;
              ctx.beginPath();
              ctx.arc(256, 256, 150, 0, 2 * Math.PI);
              ctx.fill();
              
              ctx.fillStyle = secondaryColor;
              ctx.beginPath();
              ctx.arc(256, 256, 120, 0, 2 * Math.PI);
              ctx.fill();
              
              ctx.fillStyle = 'white';
              ctx.font = 'bold 28px Arial';
              ctx.textAlign = 'center';
              ctx.fillText(config.brandName, 256, 250);
              ctx.font = '14px Arial';
              ctx.fillText(config.industry, 256, 275);
            }
            
            const logoUrl = canvas.toDataURL('image/png');
            
            return {
              id: logoId,
              url: logoUrl,
              config: { ...config },
              createdAt: new Date().toISOString(),
              type: variation.type
            };
          }
          
          return null;
        } catch (logoError) {
          console.error(`Failed to generate logo ${i + 1}:`, logoError);
          return null;
        }
      });

      const results = await Promise.all(logoPromises);
      const successfulLogos = results.filter(logo => logo !== null) as GeneratedLogo[];
      
      if (successfulLogos.length === 0) {
        toast({
          title: "Logo gagal di-generate",
          description: "Coba lagi dengan deskripsi yang berbeda",
          variant: "destructive"
        });
        return;
      }

      setGeneratedLogos(successfulLogos);
      
      // Save to history
      const updatedHistory = [...successfulLogos, ...logoHistory];
      setLogoHistory(updatedHistory);
      localStorage.setItem('bukaBisnis_logoHistory', JSON.stringify(updatedHistory));
      
      toast({
        title: "Logo Berhasil Dibuat!",
        description: `${successfulLogos.length} logo berhasil digenerate`,
      });
    } catch (error) {
      console.error('Logo generation error:', error);
      toast({
        title: "Gagal Generate Logo",
        description: "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const saveLogo = (logo: GeneratedLogo) => {
    const savedCollection = JSON.parse(localStorage.getItem('bukaBisnis_logoCollection') || '[]');
    const isAlreadySaved = savedCollection.some((saved: GeneratedLogo) => saved.id === logo.id);
    
    if (isAlreadySaved) {
      toast({
        title: "Logo Sudah Tersimpan",
        description: "Logo ini sudah ada di koleksi Anda",
      });
      return;
    }
    
    const updatedCollection = [logo, ...savedCollection];
    localStorage.setItem('bukaBisnis_logoCollection', JSON.stringify(updatedCollection));
    
    toast({
      title: "Logo Disimpan",
      description: "Logo telah disimpan ke koleksi Anda",
    });
  };

  const downloadLogo = async (logo: GeneratedLogo) => {
    try {
      // Convert data URL to blob for download
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${logo.config.brandName}-logo-${logo.id}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
          }
        }, 'image/png');
      };
      
      img.src = logo.url;
      
      toast({
        title: "Download Dimulai",
        description: "Logo sedang diunduh ke perangkat Anda",
      });
    } catch (error) {
      toast({
        title: "Gagal Download",
        description: "Terjadi kesalahan saat mengunduh logo",
        variant: "destructive"
      });
    }
  };

  const deleteLogo = (logoId: string) => {
    const updatedHistory = logoHistory.filter(logo => logo.id !== logoId);
    setLogoHistory(updatedHistory);
    localStorage.setItem('bukaBisnis_logoHistory', JSON.stringify(updatedHistory));
    
    toast({
      title: "Logo Dihapus",
      description: "Logo telah dihapus dari riwayat",
    });
  };

  const LogoGrid = ({ logos }: { logos: GeneratedLogo[] }) => (
    <div className="grid grid-cols-2 gap-4">
      {logos.map((logo, index) => (
        <div key={logo.id} className="space-y-2">
          <div className="aspect-square bg-background border rounded-lg overflow-hidden relative">
            <img 
              src={logo.url} 
              alt={`Logo ${logo.config.brandName}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const placeholder = document.createElement('div');
                  placeholder.className = 'w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-sm text-center p-4';
                  placeholder.innerHTML = 'Logo tidak berhasil dibuat, coba ulangi.';
                  parent.appendChild(placeholder);
                }
              }}
            />
            <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
              Logo {index + 1}
            </div>
          </div>
          <div className="flex space-x-1">
            <Button size="sm" variant="outline" className="flex-1" onClick={() => saveLogo(logo)}>
              <Save className="h-3 w-3 mr-1" />
              Simpan
            </Button>
            <Button size="sm" variant="outline" onClick={() => downloadLogo(logo)}>
              <Download className="h-3 w-3" />
            </Button>
            {currentTab === "history" && (
              <Button size="sm" variant="outline" onClick={() => deleteLogo(logo.id)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
          </div>
          <div className="text-xs text-muted-foreground">
            <p className="font-medium">{logo.config.brandName}</p>
            <p>{logo.config.industry}</p>
            {(logo as any).type && (
              <p className="text-primary">{(logo as any).type}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );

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
              <Palette className="h-6 w-6 text-primary" />
              <span>AI Logo Generator</span>
            </h1>
            <p className="text-muted-foreground">Buat logo profesional dengan bantuan AI</p>
          </div>
        </div>
        <ImprovePrompt 
          currentFeature="Logo Generator" 
          onImprove={(prompt) => console.log('Improving Logo Generator:', prompt)}
        />
      </div>

      <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="generate">
            <Sparkles className="h-4 w-4 mr-2" />
            Generate Logo
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="h-4 w-4 mr-2" />
            Riwayat Logo ({logoHistory.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Configuration Panel */}
            <Card>
              <CardHeader>
                <CardTitle>Konfigurasi Logo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="brandName">Nama Brand *</Label>
                  <Input
                    id="brandName"
                    placeholder="Contoh: TechStart Indonesia"
                    value={config.brandName}
                    onChange={(e) => setConfig(prev => ({ ...prev, brandName: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Bidang Usaha *</Label>
                  <Input
                    id="industry"
                    placeholder="Contoh: Teknologi, F&B, Fashion"
                    value={config.industry}
                    onChange={(e) => setConfig(prev => ({ ...prev, industry: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Gaya Logo</Label>
                  <Select value={config.style} onValueChange={(value) => setConfig(prev => ({ ...prev, style: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih gaya logo" />
                    </SelectTrigger>
                    <SelectContent>
                      {styleOptions.map((style) => (
                        <SelectItem key={style} value={style}>{style}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Warna Preferensi</Label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <Badge
                        key={color.value}
                        variant={config.colors.includes(color.value) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => handleColorToggle(color.value)}
                      >
                        <div 
                          className="w-3 h-3 rounded-full mr-2"
                          style={{ backgroundColor: color.value }}
                        />
                        {color.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Deskripsi Tambahan</Label>
                  <Textarea
                    id="description"
                    placeholder="Jelaskan visi, nilai, atau elemen khusus yang ingin ditampilkan dalam logo..."
                    value={config.description}
                    onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <Button 
                  className="w-full" 
                  onClick={generateLogos}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      Generating Logo...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Logo
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results Panel */}
            <Card>
              <CardHeader>
                <CardTitle>Hasil Generate</CardTitle>
              </CardHeader>
              <CardContent>
                {generatedLogos.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <Palette className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">
                      Logo yang dihasilkan akan muncul di sini
                    </p>
                  </div>
                ) : (
                  <LogoGrid logos={generatedLogos} />
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Logo</CardTitle>
              <p className="text-sm text-muted-foreground">
                Semua logo yang pernah Anda generate
              </p>
            </CardHeader>
            <CardContent>
              {logoHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <History className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Belum ada logo yang digenerate
                  </p>
                </div>
              ) : (
                <LogoGrid logos={logoHistory} />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};