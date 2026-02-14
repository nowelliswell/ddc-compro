import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Bagaimana cara booking dokter gigi di Darmawan Dental Clinic?",
    a: "Anda bisa melakukan booking dokter gigi melalui WhatsApp kami. Cukup kirim pesan dengan nama, tanggal yang diinginkan, dan keluhan Anda. Tim kami akan segera mengonfirmasi jadwal.",
  },
  {
    q: "Apakah klinik gigi ini menyediakan antrian online?",
    a: "Ya! Darmawan Dental Clinic menyediakan sistem antrian online klinik gigi sehingga Anda tidak perlu menunggu lama di klinik. Anda akan mendapatkan nomor antrian setelah booking.",
  },
  {
    q: "Berapa biaya konsultasi awal di klinik gigi?",
    a: "Biaya konsultasi awal sangat terjangkau. Silakan hubungi kami melalui WhatsApp untuk informasi biaya terbaru sesuai keluhan Anda.",
  },
  {
    q: "Apakah tersedia layanan untuk anak-anak?",
    a: "Tentu! Kami melayani perawatan gigi untuk segala usia, termasuk anak-anak. Dokter gigi kami berpengalaman menangani pasien anak dengan pendekatan yang ramah dan menyenangkan.",
  },
  {
    q: "Apa saja metode pembayaran yang diterima?",
    a: "Kami menerima pembayaran tunai, transfer bank, dan berbagai metode pembayaran digital. Kami juga bekerja sama dengan beberapa asuransi kesehatan.",
  },
  {
    q: "Apakah prosedur perawatan gigi terasa sakit?",
    a: "Kami menggunakan teknik anestesi lokal modern yang membuat prosedur minim rasa sakit. Kenyamanan pasien adalah prioritas kami dalam setiap tindakan.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Pertanyaan <span className="text-primary">Umum (FAQ)</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Temukan jawaban untuk pertanyaan yang sering diajukan seputar layanan klinik gigi kami.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-lg border px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
