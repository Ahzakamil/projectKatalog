"use client";

import { type FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BookCard from "./BookCard";
import type { Book } from "@/lib/open-library";
import {
  type DashboardRecord,
  type DashboardSection,
  type PersonalBook,
  type WorkflowStatus,
} from "@/lib/library-dashboard";
import {
  updateLibraryDashboard,
  useLibraryDashboardStore,
} from "@/lib/library-dashboard-store";

type DashboardIconName =
  | "overview"
  | "collection"
  | "bookmark"
  | "tasks";

type SubjectIconName =
  | "money"
  | "technology"
  | "science"
  | "health"
  | "education"
  | "business"
  | "programming"
  | "architecture"
  | "fiction"
  | "non-fiction";

const primaryItems: { icon: DashboardIconName; label: DashboardSection }[] = [
  { icon: "overview", label: "Overview" },
  { icon: "collection", label: "Koleksi Buku" },
  { icon: "bookmark", label: "Buku Favorit" },
  { icon: "tasks", label: "Tasks" },
];

const popularSubjects: { label: string; icon: SubjectIconName }[] = [
  { label: "Money", icon: "money" },
  { label: "Technology", icon: "technology" },
  { label: "Science", icon: "science" },
  { label: "Health", icon: "health" },
  { label: "Education", icon: "education" },
  { label: "Business", icon: "business" },
  { label: "Programming", icon: "programming" },
  { label: "Architecture", icon: "architecture" },
  { label: "Fiction", icon: "fiction" },
  { label: "Non-Fiction", icon: "non-fiction" },
];

const statusFilters: ("Semua" | WorkflowStatus)[] = [
  "Semua",
  "Belum dimulai",
  "Sedang berjalan",
  "Selesai",
];

type SortKey = "name" | "priority" | "date" | "status";

const priorityOrder = { Tinggi: 3, Sedang: 2, Rendah: 1 };

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function exportTasks(records: DashboardRecord[]) {
  const rows = [
    ["Nama", "Kategori", "Detail", "Prioritas", "Tanggal", "Status"],
    ...records.map((item) => [
      item.name,
      item.category,
      item.detail,
      item.priority,
      item.date,
      item.status,
    ]),
  ];
  const csv = rows
    .map((row) =>
      row
        .map((value) => `"${value.replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\r\n");
  const blob = new Blob([`\uFEFF${csv}`], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `tasks-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function DashboardIcon({
  name,
  size = 16,
}: {
  name: DashboardIconName;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "overview" ? (
        <>
          <path d="m3.5 10 8.5-7 8.5 7" />
          <path d="M5.5 9v11h13V9M9.5 20v-6h5v6" />
        </>
      ) : name === "collection" ? (
        <>
          <path d="M4 5.5h4.5a3.5 3.5 0 0 1 3.5 3.5v11a3.5 3.5 0 0 0-3.5-3.5H4z" />
          <path d="M20 5.5h-4.5A3.5 3.5 0 0 0 12 9v11a3.5 3.5 0 0 1 3.5-3.5H20z" />
        </>
      ) : name === "bookmark" ? (
        <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      ) : (
        <>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="m8.5 10 2 2 4-4M8.5 16h7" />
        </>
      )}
    </svg>
  );
}

function SubjectIcon({
  name,
  size = 16,
}: {
  name: SubjectIconName;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "money" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5c-.7-.7-1.8-1-3.2-1-1.9 0-3.3.9-3.3 2.3 0 3.6 6.5 1.5 6.5 5 0 1.5-1.4 2.5-3.4 2.5-1.5 0-2.8-.5-3.7-1.4M12 5.8v12.4" />
        </>
      ) : name === "technology" ? (
        <>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9.5 2.5v2M14.5 2.5v2M9.5 19.5v2M14.5 19.5v2M2.5 9.5h2M2.5 14.5h2M19.5 9.5h2M19.5 14.5h2" />
          <path d="M10 10h4v4h-4z" />
        </>
      ) : name === "science" ? (
        <>
          <path d="M9 3h6M10 3v6l-5 8.5A2.6 2.6 0 0 0 7.3 21h9.4a2.6 2.6 0 0 0 2.3-3.5L14 9V3" />
          <path d="M8 16h8" />
        </>
      ) : name === "health" ? (
        <>
          <path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4z" />
          <path d="M7.5 12h2l1.2-2.5 2.1 5 1.2-2.5h2.5" />
        </>
      ) : name === "education" ? (
        <>
          <path d="m3 9 9-4 9 4-9 4z" />
          <path d="M7 11.2V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.8M21 9v5" />
        </>
      ) : name === "business" ? (
        <>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18M10 12v2h4v-2" />
        </>
      ) : name === "programming" ? (
        <>
          <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 6l-3 12" />
        </>
      ) : name === "architecture" ? (
        <>
          <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7M8 10h8" />
        </>
      ) : name === "fiction" ? (
        <>
          <path d="M3.5 5.5A3.5 3.5 0 0 1 7 2h5v17H7a3.5 3.5 0 0 0-3.5 3.5z" />
          <path d="M20.5 5.5A3.5 3.5 0 0 0 17 2h-5v17h5a3.5 3.5 0 0 1 3.5 3.5z" />
        </>
      ) : (
        <>
          <path d="M6 2h8l4 4v16H6z" />
          <path d="M14 2v5h5M9 12h6M9 16h6" />
        </>
      )}
    </svg>
  );
}

function sortRecords(
  items: DashboardRecord[],
  sortKey: SortKey,
  direction: "asc" | "desc",
) {
  const multiplier = direction === "asc" ? 1 : -1;
  return [...items].sort((a, b) => {
    let comparison = 0;
    if (sortKey === "priority") {
      comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
    } else if (sortKey === "date") {
      comparison = a.date.localeCompare(b.date);
    } else if (sortKey === "status") {
      comparison = a.status.localeCompare(b.status, "id");
    } else {
      comparison = a.name.localeCompare(b.name, "id");
    }
    return comparison * multiplier;
  });
}

function LibrarySidebar({
  selectedSection,
  query,
  collapsed,
  mobileOpen,
  onSelectSection,
  onToggleCollapse,
  onToggleMobile,
}: {
  selectedSection: DashboardSection;
  query: string;
  collapsed: boolean;
  mobileOpen: boolean;
  onSelectSection: (section: DashboardSection) => void;
  onToggleCollapse: () => void;
  onToggleMobile: () => void;
}) {
  return (
    <>
      {mobileOpen && (
        <button
          className="dashboard-sidebar-scrim"
          type="button"
          aria-label="Tutup navigasi"
          onClick={onToggleMobile}
        />
      )}
      <aside
        className={`library-sidebar${collapsed ? " is-collapsed" : ""}${mobileOpen ? " is-mobile-open" : ""}`}
        aria-label="Navigasi dashboard"
      >
        <div className="library-sidebar-heading">
          <Link className="library-sidebar-brand" href="/" aria-label="KlikBaca Hub">
            <Image
              className="library-sidebar-logo"
              src="/image/logo.png"
              alt="KlikBaca"
              width={200}
              height={100}
              priority
            />
          </Link>
          <button
            className="library-sidebar-collapse"
            type="button"
            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            title={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            onClick={onToggleCollapse}
          >
            ◧
          </button>
          <button
            className="library-sidebar-mobile-close"
            type="button"
            aria-label="Tutup navigasi"
            onClick={onToggleMobile}
          >
            ×
          </button>
        </div>

        <nav className="library-primary-nav" aria-label="Menu utama">
          {primaryItems.map((item) => (
            <button
              className={`library-nav-item${selectedSection === item.label ? " is-active" : ""}`}
              key={item.label}
              type="button"
              title={
                collapsed
                  ? item.label === "Buku Favorit"
                    ? "Simpan"
                    : item.label
                  : undefined
              }
              aria-current={
                selectedSection === item.label ? "page" : undefined
              }
              onClick={() => onSelectSection(item.label)}
            >
              <span className="library-nav-icon" aria-hidden="true">
                <DashboardIcon name={item.icon} />
              </span>
              <span className="library-nav-label">
                {item.label === "Buku Favorit" ? "Simpan" : item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="library-list-heading">
          <span>Popular Subjects</span>
        </div>
        <nav className="library-list-nav" aria-label="Topik populer">
          {popularSubjects.map((subject) => {
            const isActive =
              query.trim().toLocaleLowerCase("id") ===
              subject.label.toLocaleLowerCase("id");
            return (
              <Link
                className={`library-list-item${isActive ? " is-active" : ""}`}
                href={`/cari?q=${encodeURIComponent(subject.label)}`}
                key={subject.label}
                title={collapsed ? subject.label : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="library-list-icon" aria-hidden="true">
                  <SubjectIcon name={subject.icon} />
                </span>
                <span className="library-list-label">{subject.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export function LibraryDashboardSkeleton() {
  return (
    <main className="library-dashboard">
      <aside className="library-sidebar" aria-hidden="true">
        <div className="library-sidebar-heading">Library</div>
        <div className="library-primary-nav">
          Overview · Koleksi Buku · Simpan · Tasks
        </div>
      </aside>
      <section className="library-dashboard-content" aria-busy="true">
        <div className="dashboard-breadcrumb">Library <span>/</span> Overview</div>
        <div className="dashboard-heading">
          <div className="dashboard-heading-icon">
            <DashboardIcon name="overview" size={21} />
          </div>
          <div>
            <h1>Overview</h1>
            <p>Kelola koleksi dan daftar bacaanmu.</p>
          </div>
        </div>
        <div className="dashboard-stat-grid">
          {["Buku ditemukan", "Ditampilkan", "Sumber katalog"].map((label) => (
            <div className="dashboard-stat-card" key={label}>
              <span>{label}</span>
              <div className="dashboard-stat-skeleton skeleton" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

type LibraryDashboardProps = {
  query: string;
  books: Book[];
  total: number;
  error: boolean;
};

export default function LibraryDashboard({
  query,
  books,
  total,
  error,
}: LibraryDashboardProps) {
  const [selectedSection, setSelectedSection] =
    useState<DashboardSection>("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<"Semua" | WorkflowStatus>("Semua");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [newTaskName, setNewTaskName] = useState("");
  const {
    tasks,
    records,
    personalBooks,
    bookmarks,
    storageError,
  } = useLibraryDashboardStore();

  const title = selectedSection;
  const isTaskView = selectedSection === "Tasks";

  const sectionRecords = useMemo(() => {
    if (selectedSection === "Tasks") return tasks;
    return records[selectedSection] ?? [];
  }, [records, selectedSection, tasks]);

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("id");
    const matches = sectionRecords.filter((item) => {
      const matchesSearch =
        !term ||
        `${item.name} ${item.category} ${item.detail} ${item.status}`
          .toLocaleLowerCase("id")
          .includes(term);
      const matchesStatus =
        statusFilter === "Semua" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
    return sortRecords(matches, sortKey, sortDirection);
  }, [search, sectionRecords, sortDirection, sortKey, statusFilter]);

  const selectSection = (section: DashboardSection) => {
    setSelectedSection(section);
    setSearch("");
    setStatusFilter("Semua");
    setMobileOpen(false);
  };

  const updateItem = (
    id: string,
    update: (item: DashboardRecord) => DashboardRecord,
  ) => {
    updateLibraryDashboard((current) => ({
      ...current,
      tasks: current.tasks.map((item) =>
        item.id === id ? update(item) : item,
      ),
      records: Object.fromEntries(
        Object.entries(current.records).map(([section, items]) => [
          section,
          items.map((item) => item.id === id ? update(item) : item),
        ]),
      ) as Record<DashboardSection, DashboardRecord[]>,
    }));
  };

  const toggleTask = (id: string, completed: boolean) => {
    updateItem(id, (item) => ({
      ...item,
      completed,
      status: completed ? "Selesai" : "Belum dimulai",
    }));
  };

  const editTask = (id: string, name: string) => {
    updateItem(id, (item) => ({
      ...item,
      name,
    }));
  };

  const deleteTask = (id: string) => {
    updateLibraryDashboard((current) => ({
      ...current,
      tasks: current.tasks.filter((item) => item.id !== id),
    }));
  };

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newTaskName.trim();
    if (!name) return;
    const newTask: DashboardRecord = {
      id: createId("task"),
      name,
      category: "Tugas workspace",
      detail: "Tugas baru menunggu pembaruan dan kolaborasi tim.",
      priority: "Sedang",
      date: new Date().toISOString().slice(0, 10),
      status: "Belum dimulai",
      completed: false,
    };
    updateLibraryDashboard((current) => ({
      ...current,
      tasks: [...current.tasks, newTask],
    }));
    setNewTaskName("");
  };

  const savePersonalBook = (book: PersonalBook) => {
    updateLibraryDashboard((current) => {
      const exists = current.personalBooks.some((item) => item.id === book.id);
      return {
        ...current,
        personalBooks: exists
          ? current.personalBooks.map((item) =>
              item.id === book.id ? book : item,
            )
          : [...current.personalBooks, book],
      };
    });
  };

  const deletePersonalBook = (id: string) => {
    updateLibraryDashboard((current) => ({
      ...current,
      personalBooks: current.personalBooks.filter((book) => book.id !== id),
    }));
  };

  const toggleBookmark = (book: Book) => {
    updateLibraryDashboard((current) => {
      const isBookmarked = current.bookmarks.some(
        (savedBook) => savedBook.key === book.key,
      );
      return {
        ...current,
        bookmarks: isBookmarked
          ? current.bookmarks.filter(
              (savedBook) => savedBook.key !== book.key,
            )
          : [...current.bookmarks, book],
      };
    });
  };

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((direction) => direction === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  return (
    <main
      className={`library-dashboard${collapsed ? " is-collapsed" : ""}${mobileOpen ? " mobile-sidebar-open" : ""}`}
    >
      <LibrarySidebar
        selectedSection={selectedSection}
        query={query}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onSelectSection={selectSection}
        onToggleCollapse={() => setCollapsed((value) => !value)}
        onToggleMobile={() => setMobileOpen((value) => !value)}
      />

      <section className="library-dashboard-content">
        {selectedSection === "Overview" && (
          <div className="dashboard-heading dashboard-heading-overview">
            <div className="dashboard-heading-icon">
              <DashboardIcon name="overview" size={21} />
            </div>
            <div>
              <h1>Katalog Perpustakaan</h1>
              <p>Dashboard katalog buku KlikBaca</p>
            </div>
          </div>
        )}

        {storageError && (
          <p className="dashboard-storage-notice" role="status">
            {storageError}
          </p>
        )}

        {selectedSection === "Overview" ? (
          <OverviewContent
            query={query}
            books={books}
            bookmarks={bookmarks}
            total={total}
            error={error}
            onToggleBookmark={toggleBookmark}
            onOpenFavorites={() => selectSection("Buku Favorit")}
          />
        ) : selectedSection === "Koleksi Buku" ? (
          <PersonalBooksContent
            books={personalBooks}
            onSave={savePersonalBook}
            onDelete={deletePersonalBook}
          />
        ) : selectedSection === "Buku Favorit" ? (
          <BookmarksContent books={bookmarks} onToggleBookmark={toggleBookmark} />
        ) : (
          <WorkspaceContent
            title={title}
            records={filteredRecords}
            allRecords={sectionRecords}
            tasks={isTaskView}
            search={search}
            onSearch={setSearch}
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onToggleSort={toggleSort}
            onToggleTask={toggleTask}
            onEditTask={editTask}
            onDeleteTask={deleteTask}
            newTaskName={newTaskName}
            onNewTaskName={setNewTaskName}
            onAddTask={addTask}
            onExportTasks={() => exportTasks(filteredRecords)}
          />
        )}
      </section>
    </main>
  );
}

function OverviewContent({
  query,
  books,
  bookmarks,
  total,
  error,
  onToggleBookmark,
  onOpenFavorites,
}: {
  query: string;
  books: Book[];
  bookmarks: Book[];
  total: number;
  error: boolean;
  onToggleBookmark: (book: Book) => void;
  onOpenFavorites: () => void;
}) {
  const [showAllBooks, setShowAllBooks] = useState(false);
  const authors = Array.from(
    new Set(books.flatMap((book) => book.author_name ?? [])),
  );
  const popularBooks = showAllBooks ? books : books.slice(0, 12);
  const nextBooks = books.slice(12, 15);

  return (
    <div className="dashboard-overview-layout">
      <section className="dashboard-overview-stats" aria-label="Ringkasan katalog">
        <article className="dashboard-overview-stat">
          <div>
            <span>Hasil katalog</span>
            <strong>{query && !error ? total.toLocaleString("id-ID") : "—"}</strong>
          </div>
          <small>{query ? "Buku tersedia dari Open Library" : "Mulai dengan pencarian buku"}</small>
        </article>
        <article className="dashboard-overview-stat">
          <div>
            <span>Ditampilkan</span>
            <strong>
              {query && !error
                ? Math.min(showAllBooks ? books.length : 12, books.length).toLocaleString("id-ID")
                : "—"}
            </strong>
          </div>
          <small>{query ? "Judul dalam pencarian ini" : "Temukan bacaan berikutnya"}</small>
        </article>
        <button
          className="dashboard-overview-stat dashboard-overview-stat-action"
          type="button"
          onClick={onOpenFavorites}
        >
          <div>
            <span>Simpan</span>
            <strong>{bookmarks.length.toLocaleString("id-ID")}</strong>
          </div>
          <small>Tersimpan di perangkat ini</small>
        </button>
      </section>

      <div className="dashboard-overview-main">
        <section className="dashboard-discovery-hero">
          <div className="dashboard-discovery-copy">
            <p className="dashboard-discovery-label">Ruang baca KlikBaca</p>
            <h2>Temukan bacaan berikutnya</h2>
            <p>
              Jelajahi katalog terbuka dan simpan buku yang ingin kamu baca.
            </p>
            <a className="dashboard-discovery-link" href="#dashboard-books">
              Jelajahi buku
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="dashboard-discovery-art" aria-hidden="true">
            {books.slice(0, 3).map((book, index) => (
              <span
                className={`dashboard-feature-cover dashboard-feature-cover-${index + 1}`}
                key={book.key}
                style={
                  book.cover_i
                    ? {
                        backgroundImage: `url("https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg")`,
                      }
                    : undefined
                }
              >
                {!book.cover_i && (book.title?.charAt(0) || "B")}
              </span>
            ))}
            {books.length === 0 && (
              <span className="dashboard-feature-book-placeholder">
                <span aria-hidden="true">▤</span>
              </span>
            )}
          </div>
        </section>

        <section className="dashboard-overview-section" id="dashboard-books">
          {books.length > 12 && (
            <div className="dashboard-overview-section-actions">
              <button
                className="dashboard-view-all"
                type="button"
                aria-expanded={showAllBooks}
                onClick={() => setShowAllBooks((visible) => !visible)}
              >
                {showAllBooks ? "Tampilkan ringkas" : "Muat lebih banyak"}
              </button>
            </div>
          )}

          {error ? (
            <p className="dashboard-overview-empty" role="alert">
              Terjadi kesalahan saat mengambil data. Periksa koneksi internet
              lalu coba lagi.
            </p>
          ) : !query ? (
            <p className="dashboard-overview-empty">
              Masukkan kata kunci di kolom pencarian untuk menampilkan buku.
            </p>
          ) : popularBooks.length ? (
            <div className="dashboard-book-grid dashboard-overview-book-grid">
              {popularBooks.map((book) => {
                const isBookmarked = bookmarks.some(
                  (savedBook) => savedBook.key === book.key,
                );
                return (
                  <div className="dashboard-book-management-card" key={book.key}>
                    <BookCard book={book} />
                    <button
                      className={`dashboard-bookmark-toggle${isBookmarked ? " is-saved" : ""}`}
                      type="button"
                      title={`${isBookmarked ? "Hapus" : "Simpan"} ${book.title ?? "buku"} ${isBookmarked ? "dari" : "ke"} daftar simpan`}
                      aria-label={`${isBookmarked ? "Hapus" : "Simpan"} ${book.title ?? "buku"} ${isBookmarked ? "dari" : "ke"} daftar simpan`}
                      aria-pressed={isBookmarked}
                      onClick={() => onToggleBookmark(book)}
                    >
                      <DashboardIcon name="bookmark" size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="dashboard-overview-empty">
              Tidak ada buku untuk “{query}”. Coba kata kunci lain.
            </p>
          )}
        </section>

        {authors.length > 0 && (
          <section className="dashboard-overview-section dashboard-authors-section">
            <div className="dashboard-overview-section-heading">
              <div>
                <h2>Penulis dalam hasil</h2>
                <p>Pilih nama untuk mencari buku lainnya.</p>
              </div>
            </div>
            <div className="dashboard-author-list">
              {authors.slice(0, 7).map((author, index) => (
                <Link
                  className="dashboard-author-link"
                  href={`/cari?q=${encodeURIComponent(author)}`}
                  key={author}
                >
                  <span
                    className={`dashboard-author-avatar dashboard-author-avatar-${index % 5}`}
                    aria-hidden="true"
                  >
                    {author
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((part) => part.charAt(0))
                      .join("")
                      .toLocaleUpperCase("id")}
                  </span>
                  <span className="dashboard-author-name">{author}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>

      <aside className="dashboard-overview-rail" aria-label="Panel katalog">
        <section className="dashboard-rail-card dashboard-source-card">
          <span className="dashboard-rail-icon" aria-hidden="true">↗</span>
          <div>
            <h2>Sumber katalog</h2>
            <p>Buku dan detailnya berasal dari Open Library.</p>
          </div>
          <a
            href="https://openlibrary.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kunjungi Open Library
          </a>
        </section>

        <section className="dashboard-rail-card dashboard-next-books">
          <div className="dashboard-rail-heading">
            <div>
              <h2>Lanjut dijelajahi</h2>
              <p>Buku lain dari hasil ini</p>
            </div>
          </div>
          {nextBooks.length ? (
            <div className="dashboard-next-book-list">
              {nextBooks.map((book) => {
                const bookId = book.key.replace(/^\/works\//, "");
                return (
                  <Link
                    className="dashboard-next-book"
                    href={`/buku/${encodeURIComponent(bookId)}`}
                    key={book.key}
                  >
                    <span
                      className="dashboard-next-book-cover"
                      style={
                        book.cover_i
                          ? {
                              backgroundImage: `url("https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg")`,
                            }
                          : undefined
                      }
                      aria-hidden="true"
                    />
                    <span className="dashboard-next-book-copy">
                      <strong>{book.title || "Tanpa judul"}</strong>
                      <small>{book.author_name?.[0] || "Penulis tidak diketahui"}</small>
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="dashboard-rail-empty">
              Hasil buku berikutnya akan muncul setelah kamu mencari.
            </p>
          )}
        </section>

        <section className="dashboard-community-card">
          <p>Temukan buku favoritmu</p>
          <h2>Simpan bacaan yang ingin kamu ingat.</h2>
          <p className="dashboard-favorites-count">
            {bookmarks.length.toLocaleString("id-ID")} buku tersimpan
          </p>
          <button
            className="dashboard-community-button"
            type="button"
            onClick={onOpenFavorites}
          >
            Buka buku favorit
            <span aria-hidden="true">→</span>
          </button>
        </section>
      </aside>
    </div>
  );
}

function PersonalBooksContent({
  books,
  onSave,
  onDelete,
}: {
  books: PersonalBook[];
  onSave: (book: PersonalBook) => void;
  onDelete: (id: string) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState({
    title: "",
    author: "",
    year: "",
    notes: "",
  });

  const filteredBooks = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("id");
    if (!term) return books;
    return books.filter((book) =>
      `${book.title} ${book.author} ${book.year} ${book.notes}`
        .toLocaleLowerCase("id")
        .includes(term),
    );
  }, [books, search]);

  const openNewBookForm = () => {
    setEditingId(null);
    setDraft({ title: "", author: "", year: "", notes: "" });
    setFormOpen(true);
  };

  const editBook = (book: PersonalBook) => {
    setEditingId(book.id);
    setDraft({
      title: book.title,
      author: book.author,
      year: book.year,
      notes: book.notes,
    });
    setFormOpen(true);
  };

  const submitBook = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.title.trim();
    const author = draft.author.trim();
    if (!title || !author) return;

    onSave({
      id: editingId ?? createId("book"),
      title,
      author,
      year: draft.year.trim(),
      notes: draft.notes.trim(),
    });
    setFormOpen(false);
    setEditingId(null);
    setDraft({ title: "", author: "", year: "", notes: "" });
  };

  return (
    <section className="dashboard-results-panel dashboard-collection-panel">
      <div className="dashboard-panel-heading">
        <div>
          <h2>Koleksi buku</h2>
          <p>Kelola buku pribadi yang ingin kamu catat.</p>
        </div>
        <button
          className="dashboard-primary-button"
          type="button"
          onClick={openNewBookForm}
        >
          Tambah buku
        </button>
      </div>

      {formOpen && (
        <form className="dashboard-book-form" onSubmit={submitBook}>
          <h3>{editingId ? "Edit buku" : "Tambah buku baru"}</h3>
          <div className="dashboard-book-form-fields">
            <label>
              Judul buku
              <input
                autoFocus
                required
                maxLength={160}
                value={draft.title}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, title: event.target.value }))
                }
              />
            </label>
            <label>
              Penulis
              <input
                required
                maxLength={120}
                value={draft.author}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, author: event.target.value }))
                }
              />
            </label>
            <label>
              Tahun terbit
              <input
                type="number"
                min="0"
                max="9999"
                value={draft.year}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, year: event.target.value }))
                }
              />
            </label>
            <label className="dashboard-book-notes-field">
              Catatan
              <textarea
                rows={3}
                maxLength={500}
                value={draft.notes}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, notes: event.target.value }))
                }
              />
            </label>
          </div>
          <div className="dashboard-book-form-actions">
            <button
              className="dashboard-secondary-button"
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditingId(null);
              }}
            >
              Batal
            </button>
            <button className="dashboard-primary-button" type="submit">
              {editingId ? "Simpan perubahan" : "Simpan buku"}
            </button>
          </div>
        </form>
      )}

      {books.length > 0 && (
        <label className="dashboard-search-field dashboard-collection-search">
          <span aria-hidden="true">⌕</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari di koleksi..."
            aria-label="Cari di koleksi buku"
          />
        </label>
      )}

      {filteredBooks.length ? (
        <div className="dashboard-personal-book-list">
          {filteredBooks.map((book) => (
            <article className="dashboard-personal-book" key={book.id}>
              <div className="dashboard-personal-book-copy">
                <h3>{book.title}</h3>
                <p>
                  {book.author}
                  {book.year ? ` · ${book.year}` : ""}
                </p>
                {book.notes && <p className="dashboard-personal-book-notes">{book.notes}</p>}
              </div>
              <div className="dashboard-personal-book-actions">
                <button
                  className="dashboard-secondary-button"
                  type="button"
                  onClick={() => editBook(book)}
                >
                  Edit
                </button>
                <button
                  className="dashboard-delete-button"
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Hapus “${book.title}” dari koleksi?`)) {
                      onDelete(book.id);
                    }
                  }}
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="dashboard-empty-state">
          {books.length
            ? "Tidak ada buku yang cocok dengan pencarian."
            : "Koleksimu masih kosong. Tambahkan buku untuk mulai mencatat."}
        </p>
      )}
    </section>
  );
}

function BookmarksContent({
  books,
  onToggleBookmark,
}: {
  books: Book[];
  onToggleBookmark: (book: Book) => void;
}) {
  return (
    <section className="dashboard-results-panel dashboard-bookmarks-panel">
      <div className="dashboard-panel-heading">
        <div>
          <h2>Simpan</h2>
          <p>Kumpulan buku yang kamu simpan di browser ini.</p>
        </div>
        <span className="dashboard-result-badge">
          {books.length} buku tersimpan
        </span>
      </div>
      {books.length ? (
        <div className="dashboard-book-grid">
          {books.map((book) => (
            <div className="dashboard-book-management-card" key={book.key}>
              <BookCard book={book} />
              <button
                className="dashboard-bookmark-toggle is-saved"
                type="button"
                title="Hapus dari daftar simpan"
                aria-label={`Hapus ${book.title ?? "buku"} dari daftar simpan`}
                onClick={() => onToggleBookmark(book)}
              >
                <DashboardIcon name="bookmark" size={15} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="dashboard-empty-state">
          Belum ada buku tersimpan. Simpan buku dari katalog untuk melihatnya di sini.
        </p>
      )}
    </section>
  );
}

function WorkspaceContent({
  title,
  records,
  allRecords,
  tasks,
  search,
  onSearch,
  statusFilter,
  onStatusFilter,
  sortKey,
  sortDirection,
  onToggleSort,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  newTaskName,
  onNewTaskName,
  onAddTask,
  onExportTasks,
}: {
  title: string;
  records: DashboardRecord[];
  allRecords: DashboardRecord[];
  tasks: boolean;
  search: string;
  onSearch: (value: string) => void;
  statusFilter: "Semua" | WorkflowStatus;
  onStatusFilter: (status: "Semua" | WorkflowStatus) => void;
  sortKey: SortKey;
  sortDirection: "asc" | "desc";
  onToggleSort: (key: SortKey) => void;
  onToggleTask: (id: string, completed: boolean) => void;
  onEditTask: (id: string, name: string) => void;
  onDeleteTask: (id: string) => void;
  newTaskName: string;
  onNewTaskName: (value: string) => void;
  onAddTask: (event: FormEvent<HTMLFormElement>) => void;
  onExportTasks: () => void;
}) {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editingTaskName, setEditingTaskName] = useState("");
  const completedPercent = allRecords.length
    ? Math.round(
        (allRecords.filter((item) => item.completed).length /
          allRecords.length) *
          100,
      )
    : 0;

  const beginTaskEdit = (item: DashboardRecord) => {
    setEditingTaskId(item.id);
    setEditingTaskName(item.name);
  };

  const saveTaskEdit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = editingTaskName.trim();
    if (!editingTaskId || !name) return;
    onEditTask(editingTaskId, name);
    setEditingTaskId(null);
    setEditingTaskName("");
  };

  return (
    <section className="dashboard-results-panel dashboard-workspace-panel">
      <div className="dashboard-panel-heading">
        <div>
          <h2>{tasks ? "Checklist & workflow" : `${title} workspace`}</h2>
          <p>
            {tasks
            ? "Pantau dan perbarui progres tugas."
              : "Cari, filter, dan urutkan item workplace."}
          </p>
        </div>
        <span className="dashboard-result-badge">
          {records.length} dari {allRecords.length} item
        </span>
      </div>

      {tasks && allRecords.length > 0 && (
        <div className="dashboard-progress">
          <div className="dashboard-progress-label">
            <span>Progres penyelesaian</span>
            <strong>{completedPercent}%</strong>
          </div>
          <div
            className="dashboard-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completedPercent}
          >
            <span
              style={{
                transform: `scaleX(${completedPercent / 100})`,
              }}
            />
          </div>
        </div>
      )}

      <div className="dashboard-table-toolbar">
        <label className="dashboard-search-field">
          <span aria-hidden="true">⌕</span>
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder={`Cari di ${title}...`}
            aria-label={`Cari di ${title}`}
          />
        </label>
        {tasks && (
          <div className="dashboard-crud-actions">
            <button
              className="dashboard-export-button"
              type="button"
              disabled={!records.length}
              onClick={onExportTasks}
            >
              Export
            </button>
            <form className="dashboard-add-task-form" onSubmit={onAddTask}>
              <input
                value={newTaskName}
                onChange={(event) => onNewTaskName(event.target.value)}
                placeholder="Tambah tugas..."
                aria-label="Nama tugas baru"
                maxLength={100}
              />
              <button type="submit" disabled={!newTaskName.trim()}>
                + Tugas
              </button>
            </form>
          </div>
        )}
      </div>

      <div className="dashboard-filter-chips" aria-label="Filter status">
        {statusFilters.map((status) => (
          <button
            className={`dashboard-filter-chip${statusFilter === status ? " is-active" : ""}`}
            type="button"
            key={status}
            aria-pressed={statusFilter === status}
            onClick={() => onStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {records.length ? (
        <div className="dashboard-table-wrap">
          <table className="dashboard-data-table">
            <thead>
              <tr>
                <th>
                  <button type="button" onClick={() => onToggleSort("name")}>
                    Nama {sortKey === "name" ? (sortDirection === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
                <th>Kategori / detail</th>
                <th>
                  <button type="button" onClick={() => onToggleSort("status")}>
                    Status {sortKey === "status" ? (sortDirection === "asc" ? "↑" : "↓") : ""}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {records.map((item) => {
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="dashboard-task-name-cell">
                        {tasks && (
                          <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={(event) =>
                              onToggleTask(item.id, event.target.checked)
                            }
                            aria-label={`Tandai ${item.name} sebagai ${item.completed ? "belum selesai" : "selesai"}`}
                          />
                        )}
                        <div>
                          <strong>{item.name}</strong>
                          {tasks && (
                            <small>
                              {item.priority} · {item.date}
                            </small>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="dashboard-table-category">{item.category}</span>
                      <span className="dashboard-table-detail">{item.detail}</span>
                    </td>
                    <td>
                      <div className="dashboard-task-status-actions">
                        <span className={`dashboard-status status-${item.status.toLowerCase().replaceAll(" ", "-")}`}>
                          {item.status}
                        </span>
                        {tasks &&
                          (editingTaskId === item.id ? (
                            <form
                              className="dashboard-task-edit-form"
                              onSubmit={saveTaskEdit}
                            >
                              <input
                                autoFocus
                                value={editingTaskName}
                                maxLength={100}
                                aria-label={`Edit nama tugas ${item.name}`}
                                onChange={(event) =>
                                  setEditingTaskName(event.target.value)
                                }
                              />
                              <button
                                className="dashboard-primary-button"
                                type="submit"
                                disabled={!editingTaskName.trim()}
                              >
                                Simpan
                              </button>
                              <button
                                className="dashboard-secondary-button"
                                type="button"
                                onClick={() => {
                                  setEditingTaskId(null);
                                  setEditingTaskName("");
                                }}
                              >
                                Batal
                              </button>
                            </form>
                          ) : (
                            <>
                              <button
                                className="dashboard-secondary-button"
                                type="button"
                                onClick={() => beginTaskEdit(item)}
                              >
                                Edit
                              </button>
                              <button
                                className="dashboard-delete-button"
                                type="button"
                                onClick={() => {
                                  if (window.confirm(`Hapus tugas “${item.name}”?`)) {
                                    onDeleteTask(item.id);
                                  }
                                }}
                              >
                                Hapus
                              </button>
                            </>
                          ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : allRecords.length ? (
        <p className="dashboard-empty-state">
          Tidak ada item yang cocok dengan pencarian atau filter ini.
        </p>
      ) : (
        <p className="dashboard-empty-state">
          {tasks
            ? `Belum ada tugas di “${title}”. Tambahkan tugas baru untuk mulai berkolaborasi.`
            : `Belum ada data di ${title}.`}
        </p>
      )}
    </section>
  );
}
