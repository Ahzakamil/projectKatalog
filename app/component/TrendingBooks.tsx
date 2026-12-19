"use client";

import { useEffect, useRef, useState } from "react";
import BookCard from "./BookCard";
import type { Book, TrendingPeriod } from "@/lib/open-library";

const periods: { id: TrendingPeriod; label: string; description: string }[] = [
  { id: "daily", label: "Hari ini", description: "hari ini" },
  { id: "weekly", label: "Minggu ini", description: "minggu ini" },
  { id: "monthly", label: "Bulan ini", description: "bulan ini" },
];

const skeletons = Array.from({ length: 14 }, (_, index) => index);

export default function TrendingBooks() {
  const [period, setPeriod] = useState<TrendingPeriod>("weekly");
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState(false);
  const cache = useRef<Partial<Record<TrendingPeriod, Book[]>>>({});

  useEffect(() => {
    const cachedBooks = cache.current[period];
    if (cachedBooks) {
      setBooks(cachedBooks);
      setError(false);
      return;
    }

    const controller = new AbortController();
    setBooks([]);
    setError(false);

    async function loadBooks() {
      try {
        const response = await fetch(
          `https://openlibrary.org/trending/${period}.json?limit=40`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = (await response.json()) as { works?: Book[] };
        const results = (data.works ?? [])
          .filter((book) => book.cover_i && book.key)
          .slice(0, 14);
        cache.current[period] = results;
        setBooks(results);
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }

    void loadBooks();
    return () => controller.abort();
  }, [period]);

  const activePeriod = periods.find((item) => item.id === period)!;

  return (
    <section className="book-grid-section" id="tren">
      <h2 className="section-title">Buku Terpopuler</h2>
      <p className="section-note">
        Buku yang sedang ramai di Open Library {activePeriod.description}. Klik
        sampul untuk melihat detailnya.
      </p>
      <div className="tren-bar" role="group" aria-label="Pilih periode tren">
        {periods.map((item) => (
          <button
            className={`tren-chip${period === item.id ? " is-on" : ""}`}
            type="button"
            key={item.id}
            aria-pressed={period === item.id}
            onClick={() => setPeriod(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className="book-grid-container"
        aria-busy={!books.length && !error}
        aria-live="polite"
      >
        {!books.length && !error
          ? skeletons.map((index) => (
              <div className="api-book-card skeleton-card" key={index} aria-hidden="true">
                <div className="book-cover skeleton" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
              </div>
            ))
          : error
            ? <p className="book-message">Daftar tren belum bisa dimuat. Periksa koneksi internet, lalu pilih periode lagi.</p>
            : books.length
              ? books.map((book) => <BookCard key={book.key} book={book} />)
              : <p className="book-message">Belum ada data tren untuk periode ini.</p>}
      </div>
    </section>
  );
}
