import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getBookDetails,
  getDescription,
  getLanguageCode,
} from "@/lib/open-library";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Detail buku - KlikBaca",
  description: "Informasi buku dari katalog Open Library.",
};

export default function BookPage({ params }: BookPageProps) {
  return (
    <main className="full-layar">
      <Suspense fallback={<BookLoading />}>
        <BookContent params={params} />
      </Suspense>
    </main>
  );
}

function BookLoading() {
  return (
    <section className="book-detail-section" aria-busy="true">
      <p className="book-message">Memuat detail buku...</p>
    </section>
  );
}

async function BookContent({ params }: BookPageProps) {
  const { id } = await params;
  if (!/^[a-z0-9]+$/i.test(id)) notFound();

  const details = await getBookDetails(id);
  if (!details) notFound();

  const { work, metadata } = details;
  const title = work.title || metadata.title || "Tanpa judul";
  const author = metadata.author_name?.[0] || "Penulis tidak diketahui";
  const description =
    getDescription(work.description) || "Deskripsi untuk buku ini belum tersedia.";
  const coverId = metadata.cover_i || work.covers?.[0];
  const subjects = work.subjects?.slice(0, 3).join(" / ");
  const yearAndPublisher = [
    metadata.first_publish_year,
    metadata.publisher?.[0],
  ].filter(Boolean).join(" · ");

  return (
    <section className="book-detail-section">
      <Link href="/cari" className="back-link">
        &larr; Kembali ke pencarian
      </Link>
      <div className="book-detail-card">
        <div className="book-cover-wrapper">
          <div
            className={`book-cover-placeholder${coverId ? "" : " no-cover"}`}
            role="img"
            aria-label={`Sampul ${title}`}
            style={
              coverId
                ? {
                    backgroundImage: `url("https://covers.openlibrary.org/b/id/${coverId}-L.jpg")`,
                  }
                : undefined
            }
          >
            {!coverId && (
              <div className="cover-title-box">
                <h2>{title}</h2>
                <p>{author}</p>
              </div>
            )}
          </div>
        </div>
        <div className="book-info-wrapper">
          {subjects && <span className="genre-tag">Genre: {subjects}</span>}
          <h1 className="book-main-title">{title}</h1>
          <p className="book-author">{author}</p>
          <p className="book-meta">{yearAndPublisher || "Informasi terbit tidak tersedia"}</p>
          <p className="book-description">{description}</p>
          <div className="genre-action-row">
            <a
              className="btn-more1"
              href={`https://openlibrary.org/works/${encodeURIComponent(id)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Baca selengkapnya</span>
              <span className="btn-arrow">&rsaquo;</span>
            </a>
          </div>
          <div className="book-stats-row">
            <div className="stat-item">
              <span className="stat-value">{metadata.number_of_pages_median ?? "-"}</span>
              <span className="stat-label">Halaman</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">
                {metadata.ratings_average ? metadata.ratings_average.toFixed(1) : "-"}
              </span>
              <span className="stat-label">Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{getLanguageCode(metadata.language)}</span>
              <span className="stat-label">Bahasa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
