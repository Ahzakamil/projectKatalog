"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";

const navigation = [
  { href: "/#about", label: "tentang" },
  { href: "/#fitur", label: "fitur" },
  { href: "/#caraKerja", label: "penggunaan" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Kontak" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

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
      <Link href="/" className="logo" aria-label="KlikBaca beranda">
        <Image src="/image/logo.png" alt="KlikBaca" width={200} height={100} priority />
      </Link>

      <form
        className="search-box"
        role="search"
        action="/cari"
        onSubmit={handleSearchSubmit}
      >
        <button className="btn-search" type="submit" aria-label="Cari buku">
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
          placeholder="Cari judul, penulis, atau topik..."
          aria-label="Cari buku"
          required
        />
      </form>

      <button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        aria-expanded={menuOpen}
        aria-controls="navLinks"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className="nav-links" id="navLinks" aria-label="Navigasi utama">
        {navigation.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
