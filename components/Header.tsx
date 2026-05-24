"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { href: "/laboratorio", label: "O laboratório" },
  { href: "/exames", label: "Exames" },
  { href: "/empresas", label: "Para empresas" },
  { href: "/duvidas", label: "Dúvidas" },
  { href: "/#contato", label: "Contato" }
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("page-scrolled", scrolled);
    return () => document.body.classList.remove("page-scrolled");
  }, [scrolled]);

  const isCurrent = (href: string) => {
    if (href.includes("#")) return false;
    return pathname === href;
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} data-header>
      <div className="container header-layout">
        <Link className="brand" href="/" aria-label="Laboratório Pró Clínica - página inicial">
          <img src="/assets/logo.png" alt="Laboratório Pró Clínica - Análises Clínicas" />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
          <span className="sr-only">Abrir menu</span>
        </button>

        <nav className="main-nav" id="menu" aria-label="Menu principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isCurrent(item.href) ? "is-current" : undefined}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            className="nav-action"
            href="https://proclinicalaboratorio.com.br/resultados/"
            target="_blank"
            rel="noopener"
            onClick={() => setMenuOpen(false)}
          >
            Resultados on-line
          </a>
        </nav>
      </div>
    </header>
  );
}
