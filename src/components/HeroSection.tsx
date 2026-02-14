import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-dental.jpg";

const HeroSection = () => {
  return (
    <section id="beranda" className="relative min-h-[90vh] flex items-center pt-16">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Interior klinik gigi Darmawan Dental Clinic yang modern dan bersih"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
            ✨ Klinik Gigi Terpercaya di Jakarta
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-foreground">
            Senyum Sehat,{" "}
            <span className="text-primary">Hidup Lebih Bahagia</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Darmawan Dental Clinic menyediakan perawatan gigi modern dengan teknologi terkini.
            Nikmati kemudahan <strong>antrian online klinik gigi</strong> dan <strong>booking dokter gigi</strong> dari rumah Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#booking">
              <Button size="lg" className="text-base px-8">
                Booking Sekarang <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="https://wa.me/6285701733651" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="text-base px-8">
                <Phone className="mr-2 h-5 w-5" /> Hubungi Kami
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
