import { CalendarDays, MapPin, ClipboardCheck, FileText } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Randevu Alın",
    description:
      "Online form, telefon veya WhatsApp üzerinden size uygun günü ve saati seçin.",
    icon: <CalendarDays size={20} aria-hidden="true" />,
  },
  {
    number: "02",
    title: "Merkeze Gelin",
    description:
      "Kimliğiniz ve gerekli belgelerinizle Muğla merkezdeki değerlendirme noktamıza gelin.",
    icon: <MapPin size={20} aria-hidden="true" />,
  },
  {
    number: "03",
    title: "Testleri Tamamlayın",
    description:
      "Uzman psikolog eşliğinde bilgisayar ve simülatör testlerinizi yaklaşık 1 saat içinde tamamlayın.",
    icon: <ClipboardCheck size={20} aria-hidden="true" />,
  },
  {
    number: "04",
    title: "Raporunuzu Alın",
    description:
      "Değerlendirme tamamlandıktan hemen sonra raporunuz hazırlanır ve tarafınıza teslim edilir.",
    icon: <FileText size={20} aria-hidden="true" />,
  },
];

export function HomeProcess() {
  return (
    <section className="home-process">
      <div className="container">
        <div className="home-section-heading">
          <p className="text-overline home-section-heading__overline">Süreç</p>
          <h2>4 Adımda Psikoteknik Değerlendirme</h2>
          <p className="text-body home-section-heading__lead">
            Tüm psikoteknik değerlendirme süreci, kayıt işlemleriyle birlikte
            ortalama 1 saat sürer.
          </p>
        </div>

        <div className="home-process__grid">
          {STEPS.map((step, index) => (
            <article key={step.number} className="card-step home-process__card">
              <div className="card-step__number">{step.number}</div>
              <div className="home-process__icon">{step.icon}</div>
              <h5>{step.title}</h5>
              <p className="text-body-sm home-process__description">
                {step.description}
              </p>
              {index < STEPS.length - 1 && (
                <span
                  className="home-process__connector"
                  aria-hidden="true"
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

