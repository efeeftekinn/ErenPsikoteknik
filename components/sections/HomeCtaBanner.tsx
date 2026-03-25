import { PhoneCall } from "lucide-react";
import Link from "next/link";

export function HomeCtaBanner() {
  return (
    <section className="home-cta">
      <div className="container home-cta__inner">
        <div className="home-cta__content">
          <h2>Randevunuzu Bugün Oluşturun</h2>
          <p className="text-body home-cta__lead">
            Eren Psikoteknik olarak, Muğla&apos;da sürücü belgesi ve iş yeri
            psikoteknik değerlendirmelerinizi aynı gün içinde tamamlamanıza
            yardımcı oluyoruz.
          </p>
        </div>
        <div className="home-cta__actions">
          <Link href="/iletisim" className="btn btn-primary btn-lg">
            Online Randevu
          </Link>
          <a
            href="tel:+905061066311"
            className="btn btn-outlined-white btn-lg home-cta__phone-btn"
          >
            <PhoneCall size={18} aria-hidden="true" />
            <span>0 (506) 106 63 11</span>
          </a>
        </div>
      </div>
    </section>
  );
}

