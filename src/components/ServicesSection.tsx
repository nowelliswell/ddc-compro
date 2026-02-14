import { Card, CardContent } from "@/components/ui/card";
import {
  Sparkles,
  Shield,
  Smile,
  Scissors,
  CircleDot,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Pembersihan Gigi",
    desc: "Scaling dan polishing profesional untuk gigi bersih dan sehat bebas karang gigi.",
  },
  {
    icon: Shield,
    title: "Tambal Gigi",
    desc: "Penambalan gigi berlubang dengan bahan komposit berkualitas tinggi dan tahan lama.",
  },
  {
    icon: Zap,
    title: "Perawatan Saluran Akar",
    desc: "Penanganan infeksi akar gigi dengan teknik modern untuk menyelamatkan gigi Anda.",
  },
  {
    icon: Smile,
    title: "Veneer Gigi",
    desc: "Lapisan estetik untuk gigi depan agar senyum Anda lebih indah dan percaya diri.",
  },
  {
    icon: CircleDot,
    title: "Ortodonti / Kawat Gigi",
    desc: "Pemasangan behel untuk merapikan susunan gigi dengan hasil optimal.",
  },
  {
    icon: Scissors,
    title: "Cabut Gigi",
    desc: "Pencabutan gigi yang aman dan minim rasa sakit oleh dokter gigi berpengalaman.",
  },
];

const ServicesSection = () => {
  return (
    <section id="layanan" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Layanan <span className="text-primary">Unggulan Kami</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami menyediakan berbagai layanan perawatan gigi lengkap untuk segala usia, dari anak-anak hingga dewasa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Card
              key={s.title}
              className="group border hover:border-primary/40 hover:shadow-lg transition-all duration-300 bg-card"
            >
              <CardContent className="pt-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-4 transition-colors">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
