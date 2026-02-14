import { Button } from "@/components/ui/button";
import { CalendarCheck, ClipboardList, CheckCircle, MessageCircle } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    step: "1",
    title: "Pilih Jadwal",
    desc: "Pilih tanggal dan waktu kunjungan yang sesuai dengan kebutuhan Anda.",
  },
  {
    icon: ClipboardList,
    step: "2",
    title: "Isi Data Diri",
    desc: "Lengkapi informasi singkat seperti nama, nomor telepon, dan keluhan Anda.",
  },
  {
    icon: CheckCircle,
    step: "3",
    title: "Konfirmasi Booking",
    desc: "Terima konfirmasi booking dan nomor antrian online via WhatsApp.",
  },
];

const BookingSection = () => {
  return (
    <section id="booking" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Antrian Online &{" "}
            <span className="text-primary">Booking Dokter Gigi</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Tidak perlu antre lama! Dengan sistem <strong>antrian online klinik gigi</strong> kami,
            Anda bisa <strong>booking dokter gigi</strong> kapan saja dan datang sesuai jadwal.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                {s.step}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="https://wa.me/6285701733651?text=Halo%2C%20saya%20ingin%20booking%20dokter%20gigi" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="text-base px-10">
              <MessageCircle className="mr-2 h-5 w-5" /> Booking via WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
