import Link from "next/link";
import type { Book } from "@/lib/open-library";

export default function BookCard({ book }: { book: Book }) {
  const bookId = book.key.replace(/^\/works\//, "");
  const coverStyle = book.cover_i
    ? {
        backgroundImage: `url("https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg")`,
      }
    : undefined;

  return (
    <Link className="api-book-card" href={`/buku/${encodeURIComponent(bookId)}`}>
      <div
        className="book-cover"
        style={coverStyle}
        role="img"
        aria-label={`Sampul ${book.title ?? "buku tanpa judul"}`}
      >
        {!book.cover_i && (
          <span className="book-cover-fallback" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 5.5h4.5A3.5 3.5 0 0 1 12 9v10.5A3.5 3.5 0 0 0 8.5 16H4z" />
              <path d="M20 5.5h-4.5A3.5 3.5 0 0 0 12 9v10.5a3.5 3.5 0 0 1 3.5-3.5H20z" />
            </svg>
            <span>{book.title || "Tanpa judul"}</span>
          </span>
        )}
      </div>
      <p className="book-name">{book.title || "Tanpa judul"}</p>
      <p className="book-author">
        {book.author_name?.[0] || "Penulis tidak diketahui"}
        {book.first_publish_year ? ` · ${book.first_publish_year}` : ""}
      </p>
    </Link>
  );
}
