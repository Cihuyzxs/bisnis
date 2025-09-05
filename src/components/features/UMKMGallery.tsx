import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ImprovePrompt } from "@/components/ui/improve-prompt";
import { MapPin, Award, MessageCircle, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UMKMPractitioner {
  id: string;
  name: string;
  region: string;
  business: string;
  description: string;
  achievements: string[];
  avatar: string;
  category: string;
}

const umkmPractitioners: UMKMPractitioner[] = [
  {
    id: '1',
    name: 'Sari Wijaya',
    region: 'Pekalongan, Jawa Tengah',
    business: 'Batik Nusantara',
    description: 'Pemilik usaha batik tradisional dengan ekspor ke 15 negara Asia Tenggara dan Eropa',
    achievements: ['Ekspor ke 15 negara', 'Omzet 2M/tahun', 'Memberdayakan 50 pengrajin'],
    avatar: '/api/placeholder/100/100',
    category: 'Fashion & Tekstil'
  },
  {
    id: '2',
    name: 'Ahmad Rizki',
    region: 'Gayo, Aceh',
    business: 'Kopi Gayo Premium',
    description: 'Founder kopi specialty yang berhasil menembus pasar Eropa dan Amerika dengan sertifikasi organik',
    achievements: ['Ekspor ke Eropa & Amerika', 'Sertifikasi Organik', 'Brand Ambassador Kopi Indonesia'],
    avatar: '/api/placeholder/100/100',
    category: 'F&B'
  },
  {
    id: '3',
    name: 'Made Sutrisno',
    region: 'Ubud, Bali',
    business: 'Kerajinan Bambu Eco',
    description: 'Pengusaha kerajinan bambu ramah lingkungan dengan distribusi global dan zero waste production',
    achievements: ['Zero Waste Production', 'Distribusi Global', 'Award Eco-Friendly Business'],
    avatar: '/api/placeholder/100/100',
    category: 'Kerajinan'
  },
  {
    id: '4',
    name: 'Rika Handayani',
    region: 'Bandung, Jawa Barat',
    business: 'Skincare Natural Indonesia',
    description: 'Founder brand skincare lokal dengan bahan alami Indonesia yang go international',
    achievements: ['Market Leader Skincare Lokal', 'Ekspor ke 8 negara', 'Featured di Vogue'],
    avatar: '/api/placeholder/100/100',
    category: 'Beauty & Health'
  },
  {
    id: '5',
    name: 'Budi Santoso',
    region: 'Solo, Jawa Tengah',
    business: 'Digital Agency Lokal',
    description: 'CEO digital agency yang membantu 500+ UMKM go digital dengan solusi teknologi terintegrasi',
    achievements: ['500+ Klien UMKM', 'Omzet 5M/tahun', 'Tech Innovation Award'],
    avatar: '/api/placeholder/100/100',
    category: 'Digital & Tech'
  },
  {
    id: '6',
    name: 'Dewi Sartika',
    region: 'Makassar, Sulawesi Selatan',
    business: 'Kuliner Khas Sulawesi',
    description: 'Pemilik restoran franchise makanan khas Sulawesi dengan 25 cabang di Indonesia',
    achievements: ['25 Cabang Franchise', 'Brand Ambassador Kuliner Sulawesi', 'Halal Certification'],
    avatar: '/api/placeholder/100/100',
    category: 'F&B'
  }
];

export const UMKMGallery = ({ onBack }: { onBack: () => void }) => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(umkmPractitioners.map(p => p.category)))];

  const filteredPractitioners = selectedCategory === 'All' 
    ? umkmPractitioners 
    : umkmPractitioners.filter(p => p.category === selectedCategory);

  const handleContactMentor = (practitioner: UMKMPractitioner) => {
    // Save contact attempt to localStorage
    const contacts = JSON.parse(localStorage.getItem('bukaBisnis_mentorContacts') || '[]');
    const newContact = {
      mentorId: practitioner.id,
      mentorName: practitioner.name,
      timestamp: new Date().toISOString(),
      status: 'requested'
    };
    localStorage.setItem('bukaBisnis_mentorContacts', JSON.stringify([newContact, ...contacts]));

    toast({
      title: "Permintaan Konsultasi Terkirim",
      description: `Kami akan menghubungkan Anda dengan ${practitioner.name} dalam 24 jam.`,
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
              <Award className="h-6 w-6 text-primary" />
              <span>Galeri Penggiat UMKM</span>
            </h1>
            <p className="text-muted-foreground">Belajar dari kisah sukses UMKM Indonesia</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <ImprovePrompt 
            currentFeature="UMKM Gallery" 
            onImprove={(prompt) => console.log('Improving UMKM Gallery:', prompt)}
          />
          <Button variant="secondary" onClick={() => {
            toast({
              title: "Fitur Segera Hadir",
              description: "Program mentoring grup akan segera tersedia",
            });
          }}>
            <Sparkles className="h-4 w-4 mr-2" />
            Program Mentoring
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* UMKM Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPractitioners.map((practitioner) => (
          <Card key={practitioner.id} className="group hover:shadow-card hover:-translate-y-1 transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-start space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={practitioner.avatar} alt={practitioner.name} />
                  <AvatarFallback>{practitioner.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{practitioner.name}</CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    {practitioner.region}
                  </div>
                  <Badge variant="outline" className="mt-2">
                    {practitioner.category}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-primary">{practitioner.business}</h4>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {practitioner.description}
                </p>
              </div>

              <div>
                <h5 className="text-sm font-medium mb-2 flex items-center">
                  <Award className="h-4 w-4 mr-1" />
                  Pencapaian Utama
                </h5>
                <div className="space-y-1">
                  {practitioner.achievements.map((achievement, index) => (
                    <div key={index} className="text-xs text-muted-foreground flex items-center">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                      {achievement}
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => handleContactMentor(practitioner)}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Hubungi Mentor
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Success Stories Section */}
      <Card className="bg-gradient-hero text-white">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-2">Bergabung dengan Komunitas UMKM</h3>
          <p className="text-white/90 mb-4">
            Dapatkan akses eksklusif ke program mentoring, workshop, dan networking dengan para penggiat UMKM sukses di Indonesia.
          </p>
          <Button variant="secondary" size="lg">
            Daftar Komunitas UMKM
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};