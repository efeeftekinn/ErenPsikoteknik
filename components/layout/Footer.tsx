import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__col">
              <div className="site-footer__brand">
                <div className="site-footer__logo-mark">EP</div>
                <div>
                  <p className="site-footer__brand-name">Eren Psikoteknik</p>
                  <p className="site-footer__brand-tagline text-body-sm">
                    Muğla&apos;da T.C. Sağlık Bakanlığı onaylı psikoteknik
                    değerlendirme merkezi.
                  </p>
                </div>
              </div>
              <div className="site-footer__social">
                <a
                  href="https://wa.me/905551112233"
                  aria-label="WhatsApp"
                  className="site-footer__social-link"
                >
                  WA
                </a>
                <a
                  href="https://instagram.com"
                  aria-label="Instagram"
                  className="site-footer__social-link"
                >
                  IG
                </a>
                <a
                  href="https://linkedin.com"
                  aria-label="LinkedIn"
                  className="site-footer__social-link"
                >
                  IN
                </a>
              </div>
            </div>

            <div className="site-footer__col">
              <h6>Hızlı Linkler</h6>
              <ul className="site-footer__link-list">
                <li>
                  <Link href="/">Anasayfa</Link>
                </li>
                <li>
                  <Link href="/psikoteknik-nedir">Psikoteknik Nedir?</Link>
                </li>
                <li>
                  <Link href="/hakkimizda">Hakkımızda</Link>
                </li>
                <li>
                  <Link href="/iletisim">İletişim</Link>
                </li>
                <li>
                  <Link href="/iletisim">Randevu Al</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h6>Hizmetlerimiz</h6>
              <ul className="site-footer__link-list">
                <li>Sürücü Belgesi Psikoteknik</li>
                <li>İş Yeri Uygunluk Değerlendirme</li>
                <li>Simülatör Testi</li>
                <li>Sık Sorulan Sorular</li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h6>İletişim Bilgileri</h6>
              <ul className="site-footer__contact-list">
                <li>
                  <span className="site-footer__contact-label">Adres</span>
                  <span className="site-footer__contact-value">
                    Muslihittin Mahalesi Mehmet Zekai Özbek sk. No 37/4 Menteşe
                    Muğla
                  </span>
                </li>
                <li>
                  <span className="site-footer__contact-label">Telefon</span>
                  <a
                    href="tel:+905061066311"
                    className="site-footer__contact-value"
                  >
                    0 (506) 106 63 11
                  </a>
                </li>
                <li>
                  <span className="site-footer__contact-label">E-posta</span>
                  <a
                    href="mailto:psikotek.eren@gmail.com"
                    className="site-footer__contact-value"
                  >
                    psikotek.eren@gmail.com
                  </a>
                </li>
                <li>
                  <span className="site-footer__contact-label">
                    Çalışma Saatleri
                  </span>
                  <span className="site-footer__contact-value">
                    Pzt–Cum: 08.00–18.00 · Cmt: 09.00–14.00
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p className="text-caption">
            © {new Date().getFullYear()} Eren Psikoteknik. Tüm hakları saklıdır.
          </p>
          <p className="text-caption">
            <Link href="/kvkk">Gizlilik Politikası</Link> ·{" "}
            <Link href="/kullanim-kosullari">Kullanım Koşulları</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

