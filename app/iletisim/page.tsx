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
    <>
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.038816963971!2d28.367!3d37.215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zTcO8xZ9sYQ!5e0!3m2!1str!2str!4v1700000000000"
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
                  <a href="tel:+905551112233" className="btn btn-primary btn-lg">
                    Hemen Ara
                    <Phone size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="https://wa.me/905551112233"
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
                    Muğla Merkez, Örnek Cad. No: 1
                    <br />
                    Muğla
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
                    <a href="tel:+905551112233">+90 (555) 111 22 33</a>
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
                    <a href="https://wa.me/905551112233">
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
                    <a href="mailto:info@erenpsikoteknik.net">
                      info@erenpsikoteknik.net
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
                    Pzt–Cum: 08.00–18.00
                    <br />
                    Cmt: 09.00–14.00 · Paz: Kapalı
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
              +90 (555) 111 22 33
            </span>
          </div>
          <a href="tel:+905551112233" className="btn btn-outlined-white">
            Şimdi Ara
          </a>
        </div>
      </div>
    </>
  );
}

