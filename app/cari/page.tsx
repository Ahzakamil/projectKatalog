import { Suspense } from "react";
import type { Metadata } from "next";
import LibraryDashboard, {
  LibraryDashboardSkeleton,
} from "../component/LibraryDashboard";
import type { Book } from "@/lib/open-library";
import { searchBooks } from "@/lib/open-library";

export const metadata: Metadata = {
  title: "Cari buku - KlikBaca",
  description: "Hasil pencarian buku di KlikBaca.",
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={<LibraryDashboardSkeleton />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = (Array.isArray(params.q) ? params.q[0] : params.q)?.trim() ?? "";

  let books: Book[] = [];
  let total = 0;
  let error = false;

  if (query) {
    try {
      const data = await searchBooks(query);
      books = data.docs ?? [];
      total = data.numFound ?? books.length;
    } catch {
      error = true;
    }
  }

  return (
    <LibraryDashboard
      query={query}
      books={books}
      total={total}
      error={error}
    />
  );
}
