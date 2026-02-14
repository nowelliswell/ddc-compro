import { Heart, Eye, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="tentang" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Tentang <span className="text-primary">Darmawan Dental Clinic</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Berdiri sejak 2010, Darmawan Dental Clinic telah melayani ribuan pasien dengan perawatan gigi berkualitas tinggi.
            Didukung oleh tim dokter gigi berpengalaman dan peralatan modern, kami berkomitmen memberikan pengalaman klinik gigi terbaik untuk Anda dan keluarga.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-8 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Visi</h3>
              <p className="text-muted-foreground">
                Menjadi klinik gigi terdepan yang menghadirkan pelayanan kesehatan gigi berkelas dunia dengan sentuhan keramahan lokal.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-8 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Misi</h3>
              <p className="text-muted-foreground">
                Memberikan perawatan gigi yang aman, nyaman, dan terjangkau menggunakan teknologi terkini serta tenaga medis profesional.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-8 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Nilai Kami</h3>
              <p className="text-muted-foreground">
                Mengutamakan kenyamanan pasien, integritas dalam setiap tindakan medis, dan inovasi berkelanjutan untuk hasil terbaik.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
