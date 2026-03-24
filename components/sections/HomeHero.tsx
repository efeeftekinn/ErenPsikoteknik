import { CalendarDays, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero__overlay" />
      <div className="container home-hero__inner">
        <div className="home-hero__content">
          <div className="home-hero__badge">
            <ShieldCheck size={16} aria-hidden="true" />
            <span className="text-overline">
              T.C. Sağlık Bakanlığı Lisanslı
            </span>
          </div>

          <h1>
            Eren Psikoteknik Değerlendirme Merkezine Hoş Geldiniz
          </h1>

          <p className="text-body-lg home-hero__lead">
            Muğla&apos;da sürücü belgesi ve iş yeri uygunluk değerlendirmelerinizi,
            Sağlık Bakanlığı onaylı test sistemlerimiz ve uzman psikolog
            kadromuzla güvenle gerçekleştiriyoruz.
          </p>

          <div className="home-hero__cta-group">
            <Link href="/iletisim" className="btn btn-primary btn-lg">
              Randevu Al
              <CalendarDays size={18} aria-hidden="true" />
            </Link>
            <Link href="/psikoteknik-nedir" className="btn btn-outlined-white btn-lg">
              Daha Fazla Bilgi
            </Link>
          </div>

          <div className="home-hero__trust">
            <TrustItem label="Bakanlık Onaylı" />
            <TrustItem label="Yaklaşık 1 Saatte Tamamlanır" />
            <TrustItem label="Uzman Psikolog Eşliğinde" />
          </div>
        </div>

        <div className="home-hero__visual" aria-hidden="true">
          <div className="home-hero__visual-card">
            <span className="home-hero__visual-chip text-caption">
              Muğla · Eren Psikoteknik
            </span>
            <p className="home-hero__visual-heading">
              Aynı Gün Sonuç, Güvenilir Değerlendirme
            </p>
            <p className="home-hero__visual-text text-body-sm">
              Randevunuzu planlayın, değerlendirme sürecinizi tek seferde
              tamamlayın.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ label }: { label: string }) {
  return (
    <div className="home-hero__trust-item text-body-sm">
      <CheckCircle2
        size={16}
        aria-hidden="true"
        className="home-hero__trust-icon"
      />
      <span>{label}</span>
    </div>
  );
}

