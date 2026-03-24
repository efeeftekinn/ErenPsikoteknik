import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Anasayfa" },
  { href: "/psikoteknik-nedir", label: "Psikoteknik Nedir?" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <div className="navbar__brand">
          <Link href="/" className="navbar__logo">
            <span className="navbar__logo-mark">EP</span>
            <div className="navbar__logo-text">
              <span className="navbar__logo-title">Eren Psikoteknik</span>
              <span className="navbar__logo-subtitle">
                Muğla Psikoteknik Değerlendirme Merkezi
              </span>
            </div>
          </Link>
        </div>
        <nav className="navbar__nav" aria-label="Ana Menü">
          <ul className="navbar__nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="navbar__nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar__cta">
          <div className="navbar__phone-chip">
            <span className="navbar__phone-label text-caption">
              Randevu Hattı
            </span>
            <a href="tel:+905551112233" className="navbar__phone-number">
              +90 (555) 111 22 33
            </a>
          </div>
          <Link href="/iletisim" className="btn btn-primary btn-lg">
            Randevu Al
          </Link>
        </div>
      </div>
    </header>
  );
}

