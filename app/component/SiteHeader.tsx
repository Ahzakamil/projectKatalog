"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";

const translations = {
  id: {
    navigation: [
      { href: "/#about", label: "tentang" },
      { href: "/#fitur", label: "fitur" },
      { href: "/#caraKerja", label: "penggunaan" },
      { href: "/#faq", label: "FAQ" },
      { href: "/#contact", label: "Kontak" },
    ],
    homeLabel: "KlikBaca beranda",
    searchLabel: "Cari buku",
    searchPlaceholder: "Cari judul, penulis, atau topik...",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    mainNavigation: "Navigasi utama",
    languageLabel: "Pilih bahasa",
  },
  en: {
    navigation: [
      { href: "/#about", label: "about" },
      { href: "/#fitur", label: "features" },
      { href: "/#caraKerja", label: "how it works" },
      { href: "/#faq", label: "FAQ" },
      { href: "/#contact", label: "contact" },
    ],
    homeLabel: "KlikBaca home",
    searchLabel: "Search books",
    searchPlaceholder: "Search by title, author, or topic...",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    languageLabel: "Choose language",
  },
} as const;

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();
  const navbarRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const text = translations[language];

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    const trimmedQuery = searchInputRef.current?.value.trim() ?? "";
    if (!trimmedQuery) {
      event.preventDefault();
      searchInputRef.current?.focus();
      return;
    }

    if (searchInputRef.current) searchInputRef.current.value = trimmedQuery;
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (searchInputRef.current) {
      searchInputRef.current.value = params.get("q") ?? "";
    }

  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!navbarRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("click", closeOnOutsideClick);
    };
  }, [menuOpen]);

  return (
    <header
      className={`navbar${menuOpen ? " open" : ""}`}
      ref={navbarRef}
    >
      <Link href="/" className="logo" aria-label={text.homeLabel}>
        <Image src="/image/logo.png" alt="KlikBaca" width={200} height={100} priority />
      </Link>

      <form
        className="search-box"
        role="search"
        action="/cari"
        onSubmit={handleSearchSubmit}
      >
        <button className="btn-search" type="submit" aria-label={text.searchLabel}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <input
          type="search"
          name="q"
          ref={searchInputRef}
          placeholder={text.searchPlaceholder}
          aria-label={text.searchLabel}
          required
        />
      </form>

      <button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? text.closeMenu : text.openMenu}
        aria-expanded={menuOpen}
        aria-controls="navLinks"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className="nav-links" id="navLinks" aria-label={text.mainNavigation}>
        {text.navigation.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <div className="nav-language" role="group" aria-label={text.languageLabel}>
          <button
            type="button"
            lang="id"
            aria-pressed={language === "id"}
            onClick={() => changeLanguage("id")}
          >
            Indonesia
          </button>
          <button
            type="button"
            lang="en"
            aria-pressed={language === "en"}
            onClick={() => changeLanguage("en")}
          >
            English
          </button>
        </div>
      </nav>
    </header>
  );
}
