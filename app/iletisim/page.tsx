import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "İletişim ve Randevu",
  description:
    "Eren Psikoteknik Muğla ile psikoteknik randevusu almak veya süreç hakkında bilgi almak için iletişim bilgilerimize ve online formumuza ulaşın.",
  alternates: {
    canonical: "/iletisim",
  },
};

export default function IletisimPage() {
  return (
    <div className="iletisim-page">
      <InnerPageHero
        breadcrumb="Anasayfa / İletişim"
        title="İletişim ve Randevu"
        lead="Sorularınız için bizimle iletişime geçin. Randevu ve süreç detayları için telefon hattımızdan hızlıca ulaşabilirsiniz."
      />

      <section className="contact-main">
        <div className="container contact-main__grid">
          <div className="contact-main__info">
            <div className="contact-main__map">
              <iframe
                title="Eren Psikoteknik Konumu - Muğla"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=28.3265%2C37.1802%2C28.3865%2C37.2402&layer=mapnik&marker=37.210172%2C28.356504"
              />
            </div>

            <div className="contact-main__details card">
              <div className="contact-main__primary">
                <h3 className="contact-main__title">İletişim Bilgileri</h3>
                <p className="text-body contact-main__subtitle">
                  Randevu ve süreç detayları için arayın. Yoğun saatlerde
                  WhatsApp üzerinden de yazabilirsiniz.
                </p>
                <div className="contact-main__primary-actions">
                  <a href="tel:+905061066311" className="btn btn-primary btn-lg">
                    Hemen Ara
                    <Phone size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="https://wa.me/905061066311"
                    className="btn btn-secondary btn-lg"
                  >
                    WhatsApp
                    <MessageCircle size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="contact-main__detail-row">
                <div className="contact-main__detail-icon">
                  <MapPin size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-caption">Adres</p>
                  <p className="text-body">
                    Muslihittin mah. Mehmet Zekai Özbek sk. No 37/4
                    Menteşe Muğla
                    <br />
                  </p>
                </div>
              </div>

              <div className="contact-main__detail-row">
                <div className="contact-main__detail-icon">
                  <Phone size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-caption">Telefon</p>
                  <p className="text-body">
                    <a href="tel:+905061066311">0 (506) 106 63 11</a>
                  </p>
                </div>
              </div>

              <div className="contact-main__detail-row">
                <div className="contact-main__detail-icon">
                  <MessageCircle size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-caption">WhatsApp</p>
                  <p className="text-body">
                    <a href="https://wa.me/905061066311">
                      WhatsApp üzerinden yazın
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-main__detail-row">
                <div className="contact-main__detail-icon">
                  <Mail size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-caption">E-posta</p>
                  <p className="text-body">
                    <a href="mailto:psikotek.eren@gmail.com">
                      psikotek.eren@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-main__detail-row">
                <div className="contact-main__detail-icon">
                  <Clock size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-caption">Çalışma Saatleri</p>
                  <p className="text-body">
                    Pzt–Cum: 09.00–18.00
                    <br />
                    Cmt: 09.00–18.00 · Paz: Kapalı
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-emergency">
        <div className="container contact-emergency__inner">
          <div className="contact-emergency__info">
            <span className="contact-emergency__icon" aria-hidden="true">
              📞
            </span>
            <span className="text-body-sm">
              Acil randevu için hemen arayın:
            </span>
            <span className="contact-emergency__phone">
              0 (506) 106 63 11
            </span>
          </div>
          <a href="tel:+905061066311" className="btn btn-outlined-white">
            Şimdi Ara
          </a>
        </div>
      </div>
    </div>
  );
}

