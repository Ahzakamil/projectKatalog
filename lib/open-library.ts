const API_ORIGIN = "https://openlibrary.org";

export type Book = {
  key: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  number_of_pages_median?: number;
  ratings_average?: number;
  language?: string[];
  publisher?: string[];
};

type SearchResponse = {
  docs?: Book[];
  numFound?: number;
};

type BookMetadata = Omit<Book, "key">;

type Description = string | { value?: string };

type Work = {
  title?: string;
  description?: Description;
  covers?: number[];
  subjects?: string[];
};

export type BookDetails = {
  work: Work;
  metadata: BookMetadata;
};

export type TrendingPeriod = "daily" | "weekly" | "monthly";

export async function searchBooks(query: string, limit = 28) {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
    fields:
      "key,title,author_name,first_publish_year,cover_i,number_of_pages_median,ratings_average,language,publisher",
  });
  const response = await fetch(`${API_ORIGIN}/search.json?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Open Library search failed: HTTP ${response.status}`);
  }

  return (await response.json()) as SearchResponse;
}

export async function getBookDetails(id: string): Promise<BookDetails | null> {
  const workResponse = await fetch(
    `${API_ORIGIN}/works/${encodeURIComponent(id)}.json`,
    { next: { revalidate: 3600 } },
  );

  if (workResponse.status === 404) return null;
  if (!workResponse.ok) {
    throw new Error(`Open Library work request failed: HTTP ${workResponse.status}`);
  }

  const params = new URLSearchParams({
    q: `key:/works/${id}`,
    fields:
      "title,author_name,first_publish_year,number_of_pages_median,ratings_average,language,publisher,cover_i",
    limit: "1",
  });
  const searchResponse = await fetch(`${API_ORIGIN}/search.json?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!searchResponse.ok) {
    throw new Error(`Open Library metadata request failed: HTTP ${searchResponse.status}`);
  }

  const [work, search] = await Promise.all([
    workResponse.json() as Promise<Work>,
    searchResponse.json() as Promise<SearchResponse>,
  ]);

  const firstResult = search.docs?.[0];
  const metadata: BookMetadata = firstResult
    ? {
        author_name: firstResult.author_name,
        cover_i: firstResult.cover_i,
        first_publish_year: firstResult.first_publish_year,
        language: firstResult.language,
        number_of_pages_median: firstResult.number_of_pages_median,
        publisher: firstResult.publisher,
        ratings_average: firstResult.ratings_average,
        title: firstResult.title,
      }
    : {};
  return { work, metadata };
}

export function getDescription(description?: Description) {
  const text =
    typeof description === "string" ? description : description?.value ?? "";

  return text
    .split(/\r?\n-{3,}/)[0]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

export function getLanguageCode(languages?: string[]) {
  const codes: Record<string, string> = {
    ara: "AR",
    dut: "NL",
    eng: "EN",
    fre: "FR",
    ger: "DE",
    ind: "ID",
    jav: "JV",
    spa: "ES",
  };
  const language = languages?.[0];
  return language ? codes[language] ?? language.toUpperCase() : "-";
}
