"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Salones", href: "/salones" },
  { label: "Eventos sociales", href: "/eventos-sociales" },
  { label: "Eventos corporativos", href: "/eventos-corporativos" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    setMenuOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
  }

  function isCurrentPage(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={handleHomeClick} aria-label="Áurea Eventos, volver al inicio">
          <span className="brand-main">ÁUREA</span>
          <span className="brand-sub">EVENTOS</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.href === "/" ? handleHomeClick : undefined}
              aria-current={isCurrentPage(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/contacto">
          Contactanos
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Navegación móvil"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={item.href === "/" ? handleHomeClick : () => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            style={{ "--nav-index": index } as React.CSSProperties}
            aria-current={isCurrentPage(item.href) ? "page" : undefined}
          >
            <span>0{index + 1}</span>
            {item.label}
          </Link>
        ))}
        <p>Canning · Buenos Aires</p>
      </nav>
    </header>
  );
}
