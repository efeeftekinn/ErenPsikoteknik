import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Randevu saatimde içeri alındım, tüm süreç çok net açıklandı. Testler beklediğimden daha kısa sürdü ve aynı gün raporumu aldım.",
    name: "Serkan K.",
    license: "D Sınıfı Ehliyet Değerlendirmesi",
  },
  {
    quote:
      "Personel çok ilgiliydi, özellikle simülatör testi sayesinde gerçek trafiğe çıkmadan dikkatimi ölçme imkânı buldum.",
    name: "Ayşe B.",
    license: "E Sınıfı Ehliyet Değerlendirmesi",
  },
  {
    quote:
      "Kurumsal olarak çalışanlarımızın psikoteknik süreçlerini Eren Psikoteknik ile yönetiyoruz, iletişimleri ve hızları çok iyi.",
    name: "Mehmet Y.",
    license: "İş Yeri Uygunluk Değerlendirmesi",
  },
];

export function HomeTestimonials() {
  return (
    <section className="home-testimonials">
      <div className="container">
        <div className="home-section-heading home-section-heading--center">
          <p className="text-overline home-section-heading__overline">
            Müşteri Görüşleri
          </p>
          <h2>Değerlendirilenler Ne Diyor?</h2>
        </div>

        <div className="home-testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="card home-testimonials__card"
            >
              <div className="home-testimonials__stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    aria-hidden="true"
                    className="home-testimonials__star-icon"
                  />
                ))}
              </div>
              <blockquote className="text-body home-testimonials__quote">
                “{item.quote}”
              </blockquote>
              <div className="home-testimonials__divider" />
              <figcaption className="home-testimonials__meta">
                <span className="home-testimonials__name">{item.name}</span>
                <span className="text-caption home-testimonials__license">
                  {item.license}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

