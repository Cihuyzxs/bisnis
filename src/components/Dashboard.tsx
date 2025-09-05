import { BusinessCard } from "@/components/BusinessCard";
import { Header } from "@/components/layout/Header";
import { LogoGenerator } from "@/components/features/LogoGenerator";
import { CompanyReview } from "@/components/features/CompanyReview";
import { BusinessConsultant } from "@/components/features/BusinessConsultant";
import { UMKMGallery } from "@/components/features/UMKMGallery";
import { ImprovePrompt } from "@/components/ui/improve-prompt";
import { 
  Palette, 
  FileText, 
  MessageCircle, 
  TrendingUp,
  Users,
  BarChart3,
  Award
} from "lucide-react";
import { useState } from "react";

export const Dashboard = () => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const features = [
    {
      id: "logo-generator",
      title: "AI Logo Generator",
      description: "Buat logo profesional untuk brand Anda dengan bantuan AI. Pilih warna, gaya, dan simbol sesuai keinginan.",
      icon: <Palette className="h-8 w-8" />,
      variant: "primary" as const,
    },
    {
      id: "company-review",
      title: "Review Perusahaan",
      description: "Analisis mendalam tentang bisnis Anda dengan insights, kelemahan, keunggulan, dan rekomendasi strategis.",
      icon: <FileText className="h-8 w-8" />,
      variant: "secondary" as const,
    },
    {
      id: "business-consultant",
      title: "Konsultan UMKM",
      description: "Konsultasi langsung dengan AI atau konsultan berpengalaman untuk strategi bisnis, marketing, dan keuangan.",
      icon: <MessageCircle className="h-8 w-8" />,
      variant: "default" as const,
    },
    {
      id: "umkm-gallery",
      title: "Galeri Penggiat UMKM",
      description: "Belajar dari kisah sukses dan hubungi mentor UMKM terpercaya dari berbagai daerah di Indonesia.",
      icon: <Award className="h-8 w-8" />,
      variant: "primary" as const,
    },
  ];

  const stats = [
    { label: "Logo Dibuat", value: "1,234", icon: <Palette className="h-5 w-5" /> },
    { label: "Review Selesai", value: "856", icon: <FileText className="h-5 w-5" /> },
    { label: "Konsultasi", value: "2,103", icon: <Users className="h-5 w-5" /> },
    { label: "Mentor UMKM", value: "150+", icon: <Award className="h-5 w-5" /> },
  ];

  const handleImprovePrompt = (newPrompt: string) => {
    // This would integrate with the AI service to improve features
    console.log('Improving with prompt:', newPrompt);
  };

  // Render specific features
  if (activeFeature === "logo-generator") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-6">
          <LogoGenerator onBack={() => setActiveFeature(null)} />
        </div>
      </div>
    );
  }

  if (activeFeature === "company-review") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-6">
          <CompanyReview onBack={() => setActiveFeature(null)} />
        </div>
      </div>
    );
  }

  if (activeFeature === "business-consultant") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-6">
          <BusinessConsultant onBack={() => setActiveFeature(null)} />
        </div>
      </div>
    );
  }

  if (activeFeature === "umkm-gallery") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-6">
          <UMKMGallery onBack={() => setActiveFeature(null)} />
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
        <div className="container relative">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Wujudkan Bisnis 
                <span className="bg-gradient-hero bg-clip-text text-transparent"> Impian Anda</span>
              </h1>
              <ImprovePrompt currentFeature="Dashboard" onImprove={handleImprovePrompt} />
            </div>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Platform AI terlengkap untuk membantu UMKM mengembangkan bisnis. 
              Dari pembuatan logo hingga konsultasi strategis, semua dalam satu tempat.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center space-x-2 text-primary mb-1">
                    {stat.icon}
                    <span className="text-2xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Fitur Unggulan Kami
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pilih fitur yang Anda butuhkan untuk mengembangkan bisnis Anda ke level selanjutnya
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {features.map((feature) => (
              <BusinessCard
                key={feature.id}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                variant={feature.variant}
                onClick={() => setActiveFeature(feature.id)}
                className="h-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16">
        <div className="container">
          <div className="bg-gradient-card rounded-2xl p-8 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <TrendingUp className="h-8 w-8 text-primary mx-auto" />
                <h3 className="text-2xl font-bold text-foreground">95%</h3>
                <p className="text-muted-foreground">Tingkat Kepuasan</p>
              </div>
              <div className="space-y-2">
                <BarChart3 className="h-8 w-8 text-secondary mx-auto" />
                <h3 className="text-2xl font-bold text-foreground">24/7</h3>
                <p className="text-muted-foreground">AI Assistant</p>
              </div>
              <div className="space-y-2">
                <Users className="h-8 w-8 text-accent mx-auto" />
                <h3 className="text-2xl font-bold text-foreground">5000+</h3>
                <p className="text-muted-foreground">UMKM Terdaftar</p>
              </div>
              <div className="space-y-2">
                <Award className="h-8 w-8 text-primary mx-auto" />
                <h3 className="text-2xl font-bold text-foreground">150+</h3>
                <p className="text-muted-foreground">Mentor Berpengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};