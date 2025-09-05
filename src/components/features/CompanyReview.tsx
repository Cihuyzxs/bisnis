import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ImprovePrompt } from "@/components/ui/improve-prompt";
import { FileText, TrendingUp, AlertTriangle, CheckCircle, Lightbulb, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CompanyData {
  name: string;
  industry: string;
  employeeCount: string;
  yearEstablished: string;
  targetMarket: string;
  mainChallenges: string;
  // Financial Information
  monthlyRevenue: string;
  netProfit: string;
  initialCapital: string;
  cashFlow: string;
  growthPercentage: string;
  mainAssets: string;
}

interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface ReviewResult {
  id: string;
  companyData: CompanyData;
  insights: string[];
  swot: SWOTAnalysis;
  financialRecommendations: string[];
  businessStrategy: string[];
  score: number;
  improvisation?: string[];
  createdAt: string;
}

const employeeRanges = [
  "1-5 orang",
  "6-20 orang", 
  "21-50 orang",
  "51-100 orang",
  "100+ orang"
];

const industries = [
  "Teknologi & IT",
  "Makanan & Minuman",
  "Fashion & Lifestyle",
  "Kesehatan & Kecantikan",
  "Pendidikan",
  "Perdagangan",
  "Jasa",
  "Manufaktur",
  "Pertanian",
  "Lainnya"
];

const cashFlowOptions = [
  "Positif (Pemasukan > Pengeluaran)",
  "Negatif (Pengeluaran > Pemasukan)",
  "Seimbang (Pemasukan = Pengeluaran)"
];

export const CompanyReview = ({ onBack }: { onBack: () => void }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<CompanyData>({
    name: "",
    industry: "",
    employeeCount: "",
    yearEstablished: "",
    targetMarket: "",
    mainChallenges: "",
    monthlyRevenue: "",
    netProfit: "",
    initialCapital: "",
    cashFlow: "",
    growthPercentage: "",
    mainAssets: ""
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [textDescription, setTextDescription] = useState("");
  const [useTextGeneration, setUseTextGeneration] = useState(false);
  const [isImprovising, setIsImprovising] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.industry) {
      toast({
        title: "Data Tidak Lengkap",
        description: "Mohon isi nama perusahaan dan bidang usaha",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 4000));
      
      const analysisResult: ReviewResult = {
        id: `review-${Date.now()}`,
        companyData: { ...formData },
        insights: [
          `Perusahaan ${formData.name} berada di industri ${formData.industry} yang kompetitif`,
          `Dengan ${formData.employeeCount} karyawan, termasuk kategori ${formData.employeeCount.includes('1-5') ? 'startup' : 'SME'}`,
          `Target pasar ${formData.targetMarket} menunjukkan fokus yang baik`,
          `Kondisi keuangan menunjukkan ${formData.cashFlow.includes('Positif') ? 'stabilitas yang baik' : 'perlu perhatian khusus'}`
        ],
        swot: {
          strengths: [
            "Tim yang kompak dan adaptif",
            "Fokus pada target pasar yang jelas",
            "Potensi pertumbuhan yang baik",
            formData.cashFlow.includes('Positif') ? "Arus kas positif yang stabil" : "Fleksibilitas dalam menghadapi perubahan"
          ],
          weaknesses: [
            "Keterbatasan sumber daya manusia",
            "Modal kerja yang terbatas",
            "Belum optimal dalam pemasaran digital",
            "Sistem operasional masih sederhana"
          ],
          opportunities: [
            "Digitalisasi proses bisnis",
            "Ekspansi ke pasar baru",
            "Kolaborasi dengan startup teknologi",
            "Optimalisasi media sosial untuk marketing"
          ],
          threats: [
            "Persaingan yang semakin ketat",
            "Perubahan regulasi pemerintah",
            "Fluktuasi ekonomi global",
            "Perubahan perilaku konsumen"
          ]
        },
        financialRecommendations: [
          "Diversifikasi sumber pendanaan",
          "Implementasi sistem accounting digital",
          "Optimalisasi cash flow management",
          "Investasi dalam teknologi untuk efisiensi",
          "Penetapan KPI keuangan yang terukur"
        ],
        businessStrategy: [
          "Fokus pada customer retention",
          "Pengembangan produk/layanan baru",
          "Kemitraan strategis dengan kompetitor",
          "Investasi dalam branding dan marketing",
          "Implementasi sistem CRM"
        ],
        score: Math.floor(Math.random() * 20) + 70, // 70-90
        createdAt: new Date().toISOString()
      };

      setReview(analysisResult);
      
      // Save to localStorage
      const savedReviews = JSON.parse(localStorage.getItem('bukaBisnis_reviews') || '[]');
      localStorage.setItem('bukaBisnis_reviews', JSON.stringify([analysisResult, ...savedReviews]));
      
      toast({
        title: "Analisis Selesai!",
        description: "Review perusahaan Anda telah berhasil dianalisis",
      });
    } catch (error) {
      toast({
        title: "Gagal Menganalisis",
        description: "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateFromText = async () => {
    if (!textDescription.trim()) {
      toast({
        title: "Deskripsi Kosong",
        description: "Mohon isi deskripsi perusahaan terlebih dahulu",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Simulate AI text analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Auto-fill form based on text description
      const autoFilledData = {
        name: "PT. Contoh Bisnis", // Would be extracted from text
        industry: textDescription.toLowerCase().includes('teknologi') ? 'Teknologi & IT' : 
                 textDescription.toLowerCase().includes('makanan') ? 'Makanan & Minuman' : 'Lainnya',
        employeeCount: "6-20 orang",
        yearEstablished: "2020",
        targetMarket: "Konsumen lokal dan regional",
        mainChallenges: "Persaingan pasar dan digitalisasi",
        monthlyRevenue: "50-100 juta",
        netProfit: "15-20%",
        initialCapital: "100-500 juta",
        cashFlow: "Positif (Pemasukan > Pengeluaran)",
        growthPercentage: "20-30%",
        mainAssets: "Peralatan operasional dan inventori"
      };
      
      setFormData(autoFilledData);
      setUseTextGeneration(false);
      
      toast({
        title: "Formulir Berhasil Diisi!",
        description: "Data telah otomatis terisi berdasarkan deskripsi Anda",
      });
    } catch (error) {
      toast({
        title: "Gagal Menganalisis",
        description: "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateImprovisation = async () => {
    if (!review) return;
    
    setIsImprovising(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const improvisation = [
        "Strategi diversifikasi: Kembangkan lini produk baru yang komplementer dengan produk utama",
        "Optimasi keuangan: Implementasikan sistem budgeting dan forecasting untuk kontrol keuangan yang lebih baik",
        "Inovasi produk: Lakukan riset pasar untuk mengidentifikasi kebutuhan konsumen yang belum terpenuhi",
        "Branding digital: Bangun presence yang kuat di media sosial dengan konten yang engaging dan konsisten",
        "Partnership strategis: Jalin kemitraan dengan perusahaan yang memiliki target market serupa untuk cross-promotion"
      ];
      
      const updatedReview = {
        ...review,
        improvisation
      };
      
      setReview(updatedReview);
      
      // Save to localStorage
      const savedReviews = JSON.parse(localStorage.getItem('bukaBisnis_reviews') || '[]');
      const updatedReviews = savedReviews.map((r: ReviewResult) => 
        r.id === review.id ? updatedReview : r
      );
      localStorage.setItem('bukaBisnis_reviews', JSON.stringify(updatedReviews));
      
      toast({
        title: "Improvisasi Selesai!",
        description: "Saran lanjutan telah berhasil dihasilkan",
      });
    } catch (error) {
      toast({
        title: "Gagal Generate Improvisasi",
        description: "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive"
      });
    } finally {
      setIsImprovising(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      industry: "",
      employeeCount: "",
      yearEstablished: "",
      targetMarket: "",
      mainChallenges: "",
      monthlyRevenue: "",
      netProfit: "",
      initialCapital: "",
      cashFlow: "",
      growthPercentage: "",
      mainAssets: ""
    });
    setReview(null);
    setTextDescription("");
    setUseTextGeneration(false);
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
              <FileText className="h-6 w-6 text-primary" />
              <span>Review Perusahaan AI</span>
            </h1>
            <p className="text-muted-foreground">Analisis mendalam bisnis Anda dengan AI</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <ImprovePrompt 
            currentFeature="Company Review" 
            onImprove={(prompt) => console.log('Improving Company Review:', prompt)}
          />
          {review && (
            <Button variant="outline" onClick={resetForm}>
              Analisis Baru
            </Button>
          )}
        </div>
      </div>

      {!review ? (
        <div className="space-y-6">
          {/* Generate by Text Option */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Generate by Text
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setUseTextGeneration(!useTextGeneration)}
                >
                  {useTextGeneration ? 'Manual Form' : 'Auto Generate'}
                </Button>
              </CardTitle>
            </CardHeader>
            {useTextGeneration && (
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="textDescription">Deskripsikan perusahaan Anda secara singkat</Label>
                  <Textarea
                    id="textDescription"
                    placeholder="Contoh: Kami adalah perusahaan teknologi yang bergerak di bidang e-commerce dengan 15 karyawan, berdiri sejak 2020. Target pasar kami adalah UMKM di Indonesia dengan omzet bulanan sekitar 200 juta rupiah..."
                    value={textDescription}
                    onChange={(e) => setTextDescription(e.target.value)}
                    rows={4}
                  />
                </div>
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={generateFromText}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      Menganalisis Deskripsi...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate dari Teks
                    </>
                  )}
                </Button>
              </CardContent>
            )}
          </Card>

          {/* Manual Form */}
          {!useTextGeneration && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Data Perusahaan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Perusahaan *</Label>
                        <Input
                          id="name"
                          placeholder="CV. Berkah Jaya"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Bidang Usaha *</Label>
                        <Select value={formData.industry} onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih bidang usaha" />
                          </SelectTrigger>
                          <SelectContent>
                            {industries.map((industry) => (
                              <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Jumlah Karyawan</Label>
                        <Select value={formData.employeeCount} onValueChange={(value) => setFormData(prev => ({ ...prev, employeeCount: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih jumlah karyawan" />
                          </SelectTrigger>
                          <SelectContent>
                            {employeeRanges.map((range) => (
                              <SelectItem key={range} value={range}>{range}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="year">Tahun Berdiri</Label>
                        <Input
                          id="year"
                          type="number"
                          placeholder="2020"
                          value={formData.yearEstablished}
                          onChange={(e) => setFormData(prev => ({ ...prev, yearEstablished: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="target">Target Pasar</Label>
                      <Input
                        id="target"
                        placeholder="Contoh: Remaja 18-25 tahun di Jakarta"
                        value={formData.targetMarket}
                        onChange={(e) => setFormData(prev => ({ ...prev, targetMarket: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="challenges">Permasalahan Utama</Label>
                      <Textarea
                        id="challenges"
                        placeholder="Jelaskan tantangan terbesar yang dihadapi perusahaan saat ini..."
                        value={formData.mainChallenges}
                        onChange={(e) => setFormData(prev => ({ ...prev, mainChallenges: e.target.value }))}
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Keuangan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="revenue">Omzet per Bulan</Label>
                        <Input
                          id="revenue"
                          placeholder="Contoh: 50-100 juta"
                          value={formData.monthlyRevenue}
                          onChange={(e) => setFormData(prev => ({ ...prev, monthlyRevenue: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profit">Laba Bersih (%)</Label>
                        <Input
                          id="profit"
                          placeholder="Contoh: 15-20%"
                          value={formData.netProfit}
                          onChange={(e) => setFormData(prev => ({ ...prev, netProfit: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="capital">Modal Awal</Label>
                        <Input
                          id="capital"
                          placeholder="Contoh: 100-500 juta"
                          value={formData.initialCapital}
                          onChange={(e) => setFormData(prev => ({ ...prev, initialCapital: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Arus Kas</Label>
                        <Select value={formData.cashFlow} onValueChange={(value) => setFormData(prev => ({ ...prev, cashFlow: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kondisi arus kas" />
                          </SelectTrigger>
                          <SelectContent>
                            {cashFlowOptions.map((option) => (
                              <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="growth">Pertumbuhan Omzet (%)</Label>
                        <Input
                          id="growth"
                          placeholder="Contoh: 20-30%"
                          value={formData.growthPercentage}
                          onChange={(e) => setFormData(prev => ({ ...prev, growthPercentage: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="assets">Aset Utama</Label>
                        <Input
                          id="assets"
                          placeholder="Contoh: Peralatan, Inventori, dll"
                          value={formData.mainAssets}
                          onChange={(e) => setFormData(prev => ({ ...prev, mainAssets: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button 
                variant="hero" 
                className="w-full"
                onClick={handleSubmit}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <TrendingUp className="h-4 w-4 mr-2 animate-pulse" />
                    Menganalisis...
                  </>
                ) : (
                  <>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Analisis Perusahaan
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      ) : (
        /* Results */
        <div className="space-y-6">
          {/* Score Card */}
          <Card className="bg-gradient-card">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{review.score}/100</div>
                <p className="text-muted-foreground">Skor Kesehatan Bisnis</p>
                <Badge variant={review.score >= 80 ? "default" : review.score >= 60 ? "secondary" : "destructive"} className="mt-2">
                  {review.score >= 80 ? "Sangat Baik" : review.score >= 60 ? "Baik" : "Perlu Perbaikan"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {review.insights.map((insight, index) => (
                  <p key={index} className="text-sm text-muted-foreground">• {insight}</p>
                ))}
              </CardContent>
            </Card>

            {/* SWOT Analysis - Strengths */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-secondary">
                  <CheckCircle className="h-5 w-5" />
                  <span>Strengths (Kekuatan)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.swot.strengths.map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm">{strength}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* SWOT Analysis - Weaknesses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-destructive">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Weaknesses (Kelemahan)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.swot.weaknesses.map((weakness, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    <span className="text-sm">{weakness}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* SWOT Analysis - Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <TrendingUp className="h-5 w-5" />
                  <span>Opportunities (Peluang)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.swot.opportunities.map((opportunity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">{opportunity}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* SWOT Analysis - Threats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-500">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Threats (Ancaman)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.swot.threats.map((threat, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">{threat}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Financial Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-accent">
                  <Lightbulb className="h-5 w-5" />
                  <span>Rekomendasi Keuangan</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.financialRecommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span className="text-sm">{rec}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Business Strategy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-primary">
                  <Lightbulb className="h-5 w-5" />
                  <span>Strategi Bisnis</span>
                </div>
                <Button 
                  variant="outline" 
                  onClick={generateImprovisation}
                  disabled={isImprovising}
                >
                  {isImprovising ? (
                    <>
                      <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      Improvisasi AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Improvisasi AI
                    </>
                  )}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {review.businessStrategy.map((strategy, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span className="text-sm">{strategy}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Improvisation Results */}
          {review.improvisation && (
            <Card className="border-accent">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-accent">
                  <Sparkles className="h-5 w-5" />
                  <span>Saran Lanjutan (AI Improvisation)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {review.improvisation.map((suggestion, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span className="text-sm">{suggestion}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};