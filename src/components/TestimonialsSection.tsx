import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Rina Susanti",
    initials: "RS",
    rating: 5,
    text: "Pelayanan sangat ramah dan profesional. Saya sudah tidak takut lagi ke dokter gigi berkat Darmawan Dental Clinic!",
  },
  {
    name: "Budi Hartono",
    initials: "BH",
    rating: 5,
    text: "Booking online-nya sangat praktis. Saya bisa pilih jadwal tanpa harus antre lama. Hasilnya pun memuaskan!",
  },
  {
    name: "Siti Nurhaliza",
    initials: "SN",
    rating: 5,
    text: "Dokternya sangat teliti dan sabar menjelaskan prosedur. Kliniknya bersih dan modern. Sangat recommended!",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimoni" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Apa Kata <span className="text-primary">Pasien Kami?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kepuasan pasien adalah prioritas utama kami. Berikut pengalaman mereka.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary/10">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-foreground">{t.name}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
