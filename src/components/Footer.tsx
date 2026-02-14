import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA */}
      <div className="bg-primary py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Siap Merawat Senyum Anda?
          </h2>
          <p className="text-primary-foreground/80 mb-6 text-lg max-w-xl mx-auto">
            Jangan tunda kesehatan gigi Anda. Booking jadwal sekarang dan rasakan pelayanan klinik gigi terbaik!
          </p>
          <a href="https://wa.me/6285701733651?text=Halo%2C%20saya%20ingin%20booking%20dokter%20gigi" target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" size="lg" className="text-base px-10">
              <MessageCircle className="mr-2 h-5 w-5" /> Booking Sekarang
            </Button>
          </a>
        </div>
      </div>

      {/* Footer info */}
      <div className="py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🦷 Darmawan Dental</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Klinik gigi modern dan terpercaya yang mengutamakan kenyamanan serta kesehatan gigi Anda.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                Jl. Kesehatan No. 123, Jakarta Selatan, DKI Jakarta 12345
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                (021) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0" />
                WhatsApp: 085701733651
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Jam Operasional</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                Senin – Jumat: 08.00 – 20.00
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                Sabtu: 08.00 – 17.00
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                Minggu: 09.00 – 15.00
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-10 pt-6 border-t border-background/10 text-center text-sm text-background/50">
          © 2025 Darmawan Dental Clinic. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
