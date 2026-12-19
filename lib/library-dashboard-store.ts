"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_LISTS,
  DEFAULT_RECORDS,
  DEFAULT_TASKS,
  isBookBookmark,
  isDashboardList,
  isDashboardRecord,
  isPersonalBook,
  normalizeWorkflowStatus,
  type DashboardList,
  type DashboardRecord,
  type DashboardSection,
  type PersonalBook,
} from "./library-dashboard";
import type { Book } from "./open-library";

const storageKey = "klikbaca-library-dashboard-v1";
const readErrorKey = Symbol("localStorage-read-error");
const sections: DashboardSection[] = [
  "Overview",
  "Koleksi Buku",
  "Buku Favorit",
  "Tasks",
];

export type LibraryDashboardData = {
  lists: DashboardList[];
  tasks: DashboardRecord[];
  records: Record<DashboardSection, DashboardRecord[]>;
  personalBooks: PersonalBook[];
  bookmarks: Book[];
};

export type LibraryDashboardSnapshot = LibraryDashboardData & {
  storageError: string;
};

const defaultSnapshot: LibraryDashboardSnapshot = {
  lists: DEFAULT_LISTS,
  tasks: DEFAULT_TASKS,
  records: DEFAULT_RECORDS,
  personalBooks: [],
  bookmarks: [],
  storageError: "",
};

let cachedRaw: string | null | typeof readErrorKey | undefined;
let cachedSnapshot = defaultSnapshot;
const listeners = new Set<() => void>();

type StoredLibraryDashboard = Omit<
  LibraryDashboardData,
  "personalBooks" | "bookmarks" | "records"
> & {
  records: Partial<Record<DashboardSection, DashboardRecord[]>>;
  personalBooks?: PersonalBook[];
  bookmarks?: Book[];
};

function isStoredDashboard(value: unknown): value is StoredLibraryDashboard {
  if (!value || typeof value !== "object") return false;
  const saved = value as Record<string, unknown>;
  const savedRecords = saved.records;

  return (
    Array.isArray(saved.lists) &&
    saved.lists.every(isDashboardList) &&
    Array.isArray(saved.tasks) &&
    saved.tasks.every(isDashboardRecord) &&
    savedRecords !== null &&
    typeof savedRecords === "object" &&
    !Array.isArray(savedRecords) &&
    sections.every((section) => {
      const records = (savedRecords as Record<string, unknown>)[section];
      if (
        (section === "Koleksi Buku" || section === "Buku Favorit") &&
        records === undefined
      ) {
        return true;
      }
      return Array.isArray(records) && records.every(isDashboardRecord);
    }) &&
    (saved.personalBooks === undefined ||
      (Array.isArray(saved.personalBooks) &&
        saved.personalBooks.every(isPersonalBook))) &&
    (saved.bookmarks === undefined ||
      (Array.isArray(saved.bookmarks) &&
        saved.bookmarks.every(isBookBookmark)))
  );
}

function normalizeRecord(record: DashboardRecord): DashboardRecord {
  const status = normalizeWorkflowStatus(record.status);
  if (!status) {
    throw new Error("Status data dashboard tidak valid.");
  }
  return {
    id: record.id,
    name: record.name,
    category: record.category,
    detail: record.detail,
    priority: record.priority,
    date: record.date,
    status,
    completed: record.completed,
    listId: record.listId,
  };
}

function getSnapshot(): LibraryDashboardSnapshot {
  if (typeof window === "undefined") return defaultSnapshot;

  let raw: string | null;
  try {
    raw = window.localStorage.getItem(storageKey);
  } catch (cause) {
    if (cachedRaw === readErrorKey) return cachedSnapshot;
    console.error("Gagal membaca data dashboard dari localStorage:", cause);
    cachedRaw = readErrorKey;
    cachedSnapshot = {
      ...defaultSnapshot,
      storageError: "Data lokal tidak dapat dibaca. Periksa penyimpanan browser.",
    };
    return cachedSnapshot;
  }

  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;

  if (!raw) {
    cachedSnapshot = defaultSnapshot;
    return cachedSnapshot;
  }

  try {
    const saved: unknown = JSON.parse(raw);
    if (!isStoredDashboard(saved)) {
      throw new Error("Data dashboard tersimpan memiliki format yang tidak valid.");
    }
    const savedRecords = saved.records;
    const records = Object.fromEntries(
      sections.map((section) => [
        section,
        (savedRecords[section] ?? []).map(normalizeRecord),
      ]),
    ) as Record<DashboardSection, DashboardRecord[]>;
    cachedSnapshot = {
      lists: saved.lists,
      tasks: saved.tasks.map(normalizeRecord),
      records,
      personalBooks: saved.personalBooks ?? [],
      bookmarks: saved.bookmarks ?? [],
      storageError: "",
    };
  } catch (cause) {
    console.error("Gagal memuat data dashboard dari localStorage:", cause);
    cachedSnapshot = {
      ...defaultSnapshot,
      storageError: "Data lokal tidak dapat dimuat. Periksa penyimpanan browser.",
    };
  }

  return cachedSnapshot;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      cachedRaw = undefined;
      emitChange();
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLibraryDashboardStore() {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultSnapshot);
}

export function updateLibraryDashboard(
  update: (current: LibraryDashboardSnapshot) => LibraryDashboardData,
) {
  const next = update(getSnapshot());
  const serialized = JSON.stringify(next);

  try {
    window.localStorage.setItem(storageKey, serialized);
    cachedRaw = serialized;
    cachedSnapshot = { ...next, storageError: "" };
  } catch (cause) {
    console.error("Gagal menyimpan perubahan dashboard:", cause);
    try {
      cachedRaw = window.localStorage.getItem(storageKey);
    } catch {
      cachedRaw = readErrorKey;
    }
    cachedSnapshot = {
      ...next,
      storageError: "Perubahan belum tersimpan di browser ini.",
    };
  }

  emitChange();
}
