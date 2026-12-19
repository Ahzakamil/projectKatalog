import type { Book } from "./open-library";

export type DashboardSection =
  | "Overview"
  | "Koleksi Buku"
  | "Buku Favorit"
  | "Tasks";

export type WorkflowStatus = "Belum dimulai" | "Sedang berjalan" | "Selesai";

export type DashboardList = {
  id: string;
  name: string;
  icon: string;
};

export type PersonalBook = {
  id: string;
  title: string;
  author: string;
  year: string;
  notes: string;
};

export type DashboardRecord = {
  id: string;
  name: string;
  category: string;
  detail: string;
  priority: "Tinggi" | "Sedang" | "Rendah";
  date: string;
  status: WorkflowStatus;
  completed: boolean;
  listId?: string;
};

export const DEFAULT_LISTS: DashboardList[] = [
  { id: "roadmap", name: "Roadmap", icon: "R" },
  { id: "recruiting", name: "Recruiting", icon: "R" },
  { id: "newsletters-podcasts", name: "Newsletters & Podcasts", icon: "N" },
  { id: "launch-calendar", name: "Launch Calendar", icon: "L" },
  { id: "tiktok-content", name: "TikTok/IG Content Calendar", icon: "T" },
  { id: "investor-updates", name: "Investor Updates", icon: "I" },
  { id: "ads-pipeline", name: "Homescreen Ads Pipeline", icon: "A" },
  { id: "feature-roadmap", name: "Feature status & roadmap", icon: "F" },
  { id: "micro-users", name: "Micro Users", icon: "M" },
  { id: "seed-fundraise", name: "Seed Fundraise 2", icon: "S" },
  { id: "founder-notes", name: "Founder Notes", icon: "F" },
  { id: "hiring-nodes", name: "Hiring Nodes", icon: "H" },
  { id: "enterprise-sales", name: "Enterprise Sales", icon: "E" },
  { id: "content-calendar", name: "Content Calendar", icon: "C" },
  { id: "fundraising", name: "Fundraising", icon: "F" },
  { id: "mergers-acquisitions", name: "M&A", icon: "M" },
];

const record = (
  id: string,
  name: string,
  category: string,
  detail: string,
  priority: DashboardRecord["priority"],
  date: string,
  status: WorkflowStatus,
  listId?: string,
): DashboardRecord => ({
  id,
  name,
  category,
  detail,
  priority,
  date,
  status,
  completed: status === "Selesai",
  listId,
});

export const DEFAULT_RECORDS: Record<DashboardSection, DashboardRecord[]> = {
  Overview: [],
  "Koleksi Buku": [],
  "Buku Favorit": [],
  Tasks: [
    record("task-review-search", "Review hasil pencarian", "Quality review", "Periksa relevansi judul dan penulis", "Tinggi", "2026-12-13", "Belum dimulai"),
    record("task-check-covers", "Periksa sampul buku", "Katalog", "Validasi sampul yang ditampilkan", "Sedang", "2026-12-14", "Sedang berjalan"),
    record("task-update-faq", "Perbarui FAQ katalog", "Konten", "Pastikan panduan pencarian tetap jelas", "Rendah", "2026-12-15", "Selesai"),
    record("task-check-api", "Pantau integrasi Open Library", "Operasional", "Pastikan data buku berhasil dimuat", "Tinggi", "2026-12-16", "Sedang berjalan"),
  ],
};

export const DEFAULT_TASKS: DashboardRecord[] = [
  record("list-roadmap-1", "Susun prioritas fitur katalog", "Roadmap", "Pilih perbaikan berdampak tinggi untuk pembaca", "Tinggi", "2026-12-14", "Belum dimulai", "roadmap"),
  record("list-roadmap-2", "Analisis permintaan pencarian", "Roadmap", "Kelompokkan topik yang sering dicari", "Sedang", "2026-12-16", "Sedang berjalan", "roadmap"),
  record("list-recruiting-1", "Review kandidat kontributor", "Recruiting", "Rangkum pengalaman dan kecocokan peran", "Sedang", "2026-12-15", "Sedang berjalan", "recruiting"),
  record("list-launch-1", "Siapkan checklist peluncuran", "Launch Calendar", "Periksa konten dan tautan sebelum publikasi", "Tinggi", "2026-12-17", "Belum dimulai", "launch-calendar"),
  record("list-feature-1", "Validasi status fitur pencarian", "Feature status & roadmap", "Pastikan pencarian dan detail buku berfungsi", "Tinggi", "2026-12-13", "Selesai", "feature-roadmap"),
  record("list-hiring-1", "Susun kebutuhan peran berikutnya", "Hiring Nodes", "Identifikasi kebutuhan kolaborasi tim", "Rendah", "2026-12-18", "Sedang berjalan", "hiring-nodes"),
  record("list-fundraise-1", "Review ringkasan pendanaan", "Fundraising", "Siapkan ringkasan untuk ditinjau tim", "Sedang", "2026-12-19", "Belum dimulai", "fundraising"),
];

const statuses: WorkflowStatus[] = [
  "Belum dimulai",
  "Sedang berjalan",
  "Selesai",
];

export function isWorkflowStatus(value: unknown): value is WorkflowStatus {
  return typeof value === "string" && statuses.includes(value as WorkflowStatus);
}

export function normalizeWorkflowStatus(value: unknown): WorkflowStatus | null {
  if (isWorkflowStatus(value)) return value;
  if (value === "Diproses AI") return "Sedang berjalan";
  if (value === "Perlu Review Manusia") return "Belum dimulai";
  if (value === "Terverifikasi") return "Selesai";
  return null;
}

export function isDashboardList(value: unknown): value is DashboardList {
  if (!value || typeof value !== "object") return false;
  const list = value as Record<string, unknown>;
  return (
    typeof list.id === "string" &&
    typeof list.name === "string" &&
    typeof list.icon === "string"
  );
}

export function isDashboardRecord(value: unknown): value is DashboardRecord {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    typeof item.detail === "string" &&
    (item.priority === "Tinggi" ||
      item.priority === "Sedang" ||
      item.priority === "Rendah") &&
    typeof item.date === "string" &&
    normalizeWorkflowStatus(item.status) !== null &&
    typeof item.completed === "boolean" &&
    (item.listId === undefined || typeof item.listId === "string")
  );
}

export function isPersonalBook(value: unknown): value is PersonalBook {
  if (!value || typeof value !== "object") return false;
  const book = value as Record<string, unknown>;
  return (
    typeof book.id === "string" &&
    typeof book.title === "string" &&
    typeof book.author === "string" &&
    typeof book.year === "string" &&
    typeof book.notes === "string"
  );
}

export function isBookBookmark(value: unknown): value is Book {
  if (!value || typeof value !== "object") return false;
  const book = value as Record<string, unknown>;
  return (
    typeof book.key === "string" &&
    (book.title === undefined || typeof book.title === "string") &&
    (book.author_name === undefined ||
      (Array.isArray(book.author_name) &&
        book.author_name.every((author) => typeof author === "string"))) &&
    (book.first_publish_year === undefined ||
      typeof book.first_publish_year === "number") &&
    (book.cover_i === undefined || typeof book.cover_i === "number") &&
    (book.number_of_pages_median === undefined ||
      typeof book.number_of_pages_median === "number") &&
    (book.ratings_average === undefined ||
      typeof book.ratings_average === "number") &&
    (book.language === undefined ||
      (Array.isArray(book.language) &&
        book.language.every((language) => typeof language === "string"))) &&
    (book.publisher === undefined ||
      (Array.isArray(book.publisher) &&
        book.publisher.every((publisher) => typeof publisher === "string")))
  );
}
