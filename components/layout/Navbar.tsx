"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Anasayfa" },
  { href: "/psikoteknik-nedir", label: "Psikoteknik Nedir?" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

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
        <div className="navbar__end">
          <button
            type="button"
            className="navbar__menu-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <span className="visually-hidden">Menüyü aç veya kapat</span>
            <span className="navbar__menu-icon" aria-hidden="true">
              <span className="navbar__menu-bar" />
              <span className="navbar__menu-bar" />
              <span className="navbar__menu-bar" />
            </span>
          </button>
          <div className="navbar__cta">
            <div className="navbar__phone-chip">
              <span className="navbar__phone-label text-caption">
                Randevu Hattı
              </span>
              <a href="tel:+905061066311" className="navbar__phone-number">
                0 (506) 106 63 11
              </a>
            </div>
            <Link href="/iletisim" className="btn btn-primary btn-lg">
              Randevu Al
            </Link>
          </div>
        </div>
      </div>

      <div
        id={panelId}
        className={open ? "navbar__drawer navbar__drawer--open" : "navbar__drawer"}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div
          className="navbar__drawer-backdrop"
          aria-hidden="true"
          onClick={close}
        />
        <nav className="navbar__drawer-panel" aria-label="Ana Menü">
          <ul className="navbar__drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="navbar__drawer-link" onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="navbar__drawer-actions">
            <a href="tel:+905061066311" className="navbar__drawer-phone">
              0 (506) 106 63 11
            </a>
            <Link
              href="/iletisim"
              className="btn btn-primary btn-lg navbar__drawer-cta"
              onClick={close}
            >
              Randevu Al
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
