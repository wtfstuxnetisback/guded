"use client";

import Image from "next/image";
import { ArrowRight, ChatCircleText, List, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState, type MouseEvent } from "react";
import { siteConfig, whatsappUrl } from "@/src/data/site-config";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-lock", menuOpen);
    return () => document.body.classList.remove("menu-lock");
  }, [menuOpen]);

  const quoteHref = whatsappUrl();

  function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    const hash = href.startsWith("/#") ? href.slice(1) : href;
    if (!hash.startsWith("#")) {
      return;
    }

    const target = document.querySelector(hash);
    if (!target) {
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    window.history.pushState(null, "", hash);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <span className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="header-inner">
        <a
          className="brand brand-logo"
          href="#inicio"
          aria-label="Guded.Up - Página inicial"
          onClick={(event) => handleAnchorClick(event, "#inicio")}
        >
          <Image
            src="/brand/guded-up-horizontal-transparent.png"
            alt="Guded.Up Marketing & Publicidade"
            width={360}
            height={80}
            priority
            unoptimized
          />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              className="nav-link"
              href={item.href}
              onClick={(event) => handleAnchorClick(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="whatsapp-link" href={quoteHref} target="_blank" rel="noreferrer">
            <ChatCircleText aria-hidden="true" size={18} weight="regular" />
            <span>WhatsApp</span>
          </a>
          <a
            className="quote-link"
            href="#demonstracao"
            onClick={(event) => handleAnchorClick(event, "#demonstracao")}
          >
            Pedir demonstração
            <ArrowRight aria-hidden="true" size={17} weight="bold" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Navegação mobile">
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={(event) => handleAnchorClick(event, item.href)}>
              {item.label}
            </a>
          ))}
          <a href="#demonstracao" onClick={(event) => handleAnchorClick(event, "#demonstracao")}>
            Pedir demonstração
          </a>
          <a href={quoteHref} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            Falar pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
