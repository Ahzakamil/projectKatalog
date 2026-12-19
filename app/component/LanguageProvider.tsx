"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type Language = "id" | "en";

type LanguageContextValue = {
  language: Language;
  changeLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

const translations: Record<string, string> = {
  "Cari buku yang kamu inginkan dengan lebih ": "Find the books you want with more ",
  "Cari buku yang kamu inginkan dengan lebih": "Find the books you want with more",
  mudah: "easy",
  cepat: "fast",
  praktis: "practical",
  nyaman: "comfortable",
  Pembaca: "Reader",
  Pustakawan: "Librarian",
  "Telusuri katalog buku dari Open Library berdasarkan judul, penulis, atau topik. Lihat detailnya, lalu baca selengkapnya di sumber resmi.":
    "Browse the Open Library catalog by title, author, or topic. View details, then read more at the official source.",
  "Telusuri katalog buku dari Open Library berdasarkan judul,": "Browse the Open Library catalog by title,",
  "penulis, atau topik. Lihat detailnya, lalu baca selengkapnya di": "author, or topic. View details, then read more at",
  "sumber resmi.": "the official source.",
  "Mulai menjelajah": "Start exploring",
  "Apa Itu KlikBaca?": "What Is KlikBaca?",
  "Tak kenal maka tak sayang, kenalan dulu yuk dengan platform kami.":
    "Get to know our platform before you start exploring.",
  "adalah website katalog buku yang memudahkan siapa saja menelusuri bacaan berdasarkan judul, penulis, atau topik sebelum membacanya.":
    " is a book catalog website that helps anyone browse books by title, author, or topic before reading.",
  "<strong>KlikBaca</strong> adalah website katalog buku yang memudahkan siapa saja menelusuri bacaan berdasarkan judul, penulis, atau topik sebelum membacanya.":
    "<strong>KlikBaca</strong> is a book catalog website that helps anyone browse books by title, author, or topic before reading.",
  "Platform ini dapat diakses dari mana saja melalui ponsel maupun komputer, tanpa mengharuskan pengguna menginstal aplikasi tambahan.":
    "The platform can be accessed from anywhere on a phone or computer without installing an additional app.",
  "Platform ini dapat diakses dari mana saja melalui ponsel": "The platform can be accessed from anywhere on a phone",
  "maupun komputer, tanpa mengharuskan pengguna menginstal": "or computer without requiring users to install",
  "aplikasi tambahan.": "an additional app.",
  Selengkapnya: "Learn more",
  "Fitur utama untuk pengalaman membaca lebih baik.":
    "Main features for a better reading experience.",
  "Kami menyajikan katalog yang rapi dan mudah diakses kapan saja untuk mendukung pencarian referensi buku kamu.":
    "We provide a tidy catalog that is easy to access anytime to help you find book references.",
  "Kami menyajikan katalog yang rapi dan mudah diakses kapan saja": "We provide a tidy catalog that is easy to access anytime",
  "untuk mendukung pencarian referensi buku kamu.": "to help you find book references.",
  "Lihat layanan": "View services",
  "Pencarian Cepat": "Fast Search",
  "Cari buku berdasarkan judul, nama penulis, atau topik dalam hitungan detik dengan hasil yang relevan.":
    "Search for books by title, author, or topic in seconds with relevant results.",
  "Cari buku berdasarkan judul, nama penulis, atau topik dalam": "Search for books by title, author, or topic in",
  "hitungan detik dengan hasil yang relevan.": "seconds with relevant results.",
  "Katalog Terbuka": "Open Catalog",
  "Data terhubung langsung dengan Open Library untuk menyajikan jutaan koleksi bacaan dari seluruh dunia.":
    "Data is connected directly to Open Library to provide millions of books from around the world.",
  "Data terhubung langsung dengan Open Library untuk menyajikan": "Data is connected directly to Open Library to provide",
  "jutaan koleksi bacaan dari seluruh dunia.": "millions of books from around the world.",
  "Detail & Sampul": "Details & Covers",
  "Kenali visual sampul, tahun terbit, dan sinopsis buku secara jelas sebelum kamu memutuskan membacanya.":
    "See the cover, publication year, and synopsis clearly before deciding to read.",
  "Kenali visual sampul, tahun terbit, dan sinopsis buku secara": "See the cover, publication year, and synopsis clearly",
  "jelas sebelum kamu memutuskan membacanya.": "before deciding to read.",
  "Tautan Sumber Resmi": "Official Source Link",
  "Buka halaman buku di Open Library langsung dari halaman detail untuk membaca atau meminjam versi digitalnya.":
    "Open a book page on Open Library directly from the detail page to read or borrow its digital edition.",
  "Buka halaman buku di Open Library langsung dari halaman detail": "Open a book page on Open Library directly from the detail page",
  "untuk membaca atau meminjam versi digitalnya.": "to read or borrow its digital edition.",
  "Bagaimana Cara Kerjanya": "How It Works",
  "KlikBaca dibuat untuk satu hal: membantu siapa saja menemukan buku yang dicari, lalu tahu ke mana harus membacanya.":
    "KlikBaca was created for one thing: helping anyone find a book and know where to read it.",
  "KlikBaca dibuat untuk satu hal: membantu siapa saja menemukan": "KlikBaca was created for one thing: helping anyone find",
  "buku yang dicari, lalu tahu ke mana harus membacanya.": "the book they need and know where to read it.",
  "Kami percaya mencari buku seharusnya tidak rumit. Ketik judul, penulis, atau topik, dan katalog langsung menampilkan hasilnya.":
    "We believe finding books should not be complicated. Type a title, author, or topic and the catalog shows results immediately.",
  "Kami percaya mencari buku seharusnya tidak rumit. Ketik judul,": "We believe finding books should not be complicated. Type a title,",
  "penulis, atau topik, dan katalog langsung menampilkan hasilnya.": "author, or topic, and the catalog shows results immediately.",
  "Kenapa kami membuat ini?": "Why did we create this?",
  "Supaya kamu bisa mengenali sebuah buku lebih dulu—lewat sampul, penulis, dan sinopsisnya—sebelum memutuskan membacanya.":
    "So you can get to know a book first through its cover, author, and synopsis before deciding to read it.",
  "Supaya kamu bisa mengenali sebuah buku lebih dulu—lewat sampul,": "So you can get to know a book first through its cover,",
  "penulis, dan sinopsisnya—sebelum memutuskan membacanya.": "author, and synopsis before deciding to read.",
  "Bagaimana katalog ini bekerja": "How this catalog works",
  "Data buku dan sampulnya diambil langsung dari Open Library, katalog terbuka yang memuat jutaan judul dari seluruh dunia.":
    "Book data and covers come directly from Open Library, an open catalog containing millions of titles worldwide.",
  "Data buku dan sampulnya diambil langsung dari Open Library,": "Book data and covers come directly from Open Library,",
  "katalog terbuka yang memuat jutaan judul dari seluruh dunia.": "an open catalog containing millions of titles worldwide.",
  "Hasil pencarian menampilkan sampul, penulis, dan tahun terbit.": "Search results show covers, authors, and publication years.",
  "Klik sampulnya untuk melihat sinopsis dan detail lain, lalu": "Click a cover to view the synopsis and other details, then",
  "pilih Baca selengkapnya untuk membuka halaman buku di Open": "choose Read more to open the book page on Open",
  "Library.": "Library.",
  "Hasil pencarian menampilkan sampul, penulis, dan tahun terbit. Klik sampulnya untuk melihat sinopsis dan detail lain, lalu pilih Baca selengkapnya untuk membuka halaman buku di Open Library.":
    "Search results show covers, authors, and publication years. Click a cover to view the synopsis and other details, then choose Read more to open the book page on Open Library.",
  "Apa yang bisa kamu lakukan": "What you can do",
  "Cari buku, lihat detailnya, lalu lanjutkan membaca di Open Library.":
    "Search for books, view details, and continue reading on Open Library.",
  "Cari buku, lihat detailnya, lalu lanjutkan membaca di Open": "Search for books, view details, and continue reading on Open",
  "Katalog ini bisa dipakai di ponsel maupun komputer, dengan tampilan sederhana supaya kamu langsung menemukan buku yang dicari.":
    "The catalog works on phones and computers with a simple layout so you can quickly find the book you need.",
  "Katalog ini bisa dipakai di ponsel maupun komputer, dengan": "The catalog works on phones and computers with",
  "tampilan sederhana supaya kamu langsung menemukan buku yang": "a simple layout so you can quickly find",
  "dicari.": "the book you need.",
  "Yang perlu diketahui": "What you should know",
  "KlikBaca adalah katalog pencarian, bukan perpustakaan fisik. Tidak semua buku bisa dibaca penuh di Open Library: sebagian hanya menampilkan informasi metadata, dan sebagian lain dapat dipinjam secara digital.":
    "KlikBaca is a search catalog, not a physical library. Not every book can be read fully on Open Library: some only show metadata, while others can be borrowed digitally.",
  "KlikBaca adalah katalog pencarian, bukan perpustakaan fisik.": "KlikBaca is a search catalog, not a physical library.",
  "Tidak semua buku bisa dibaca penuh di Open Library: sebagian": "Not every book can be read fully on Open Library: some",
  "hanya menampilkan informasi metadata, dan sebagian lain dapat": "only show metadata, while others can",
  "dipinjam secara digital.": "be borrowed digitally.",
  "Kami terus menyempurnakan KlikBaca, merapikan tampilan dan memperjelas informasi supaya pencarian semakin nyaman.":
    "We continue improving KlikBaca by tidying the interface and clarifying information so searching becomes easier.",
  "Kami terus menyempurnakan KlikBaca, merapikan tampilan dan": "We continue improving KlikBaca by tidying the interface and",
  "memperjelas informasi supaya pencarian semakin nyaman.": "clarifying information so searching becomes easier.",
  "Katalog buku": "Book catalog",
  "Temukan buku yang kamu butuhkan.": "Find the book you need.",
  Pencarian: "Search",
  "Cari judul": "Search titles",
  "Ketik judul, nama penulis, atau topik, dan temukan buku yang kamu cari dalam hitungan detik.":
    "Type a title, author, or topic and find the book you need in seconds.",
  "Cari penulis": "Search authors",
  "Ketik nama penulis favoritmu di kolom pencarian dan lihat daftar karya-karyanya.":
    "Type your favorite author's name in the search box and view their works.",
  Detail: "Details",
  "Lihat detail buku": "View book details",
  "Klik sampul untuk melihat sinopsis, tahun terbit, dan informasi lengkap lainnya.":
    "Click a cover to view the synopsis, publication year, and other details.",
  Sumber: "Source",
  "Baca selengkapnya": "Read more",
  "Dari halaman detail, buka Open Library untuk membaca atau meminjam versi digitalnya bila tersedia.":
    "From the detail page, open Open Library to read or borrow a digital edition when available.",
  "Apa yang Mereka Katakan": "What They Say",
  "Pertanyaan Umum": "Frequently Asked Questions",
  "Jawaban singkat seputar penggunaan katalog KlikBaca.":
    "Short answers about using the KlikBaca catalog.",
  "Memudahkan siapa saja menemukan buku yang dicari":
    "Making it easier for anyone to find a book",
  "Memudahkan siapa saja": "Making it easier for anyone",
  "menemukan buku yang dicari": "to find a book",
  "Halo 👋 ʕ•ᴥ•ʔ": "Hello 👋 ʕ•ᴥ•ʔ",
  "Aku pendiri KlikBaca, katalog untuk mencari buku berdasarkan judul, penulis, atau topik.":
    "I'm the founder of KlikBaca, a catalog for finding books by title, author, or topic.",
  "Aku pendiri KlikBaca, katalog untuk mencari buku berdasarkan": "I'm the founder of KlikBaca, a catalog for finding books by",
  "judul, penulis, atau topik.": "title, author, or topic.",
  "Tujuan aku membuat website KlikBaca adalah membantu menumbuhkan minat baca, khususnya di kalangan anak muda, lewat pencarian buku yang lebih mudah dan praktis.":
    "I created KlikBaca to help grow interest in reading, especially among young people, through simpler and more practical book searches.",
  "Tujuan aku membuat website KlikBaca adalah membantu menumbuhkan": "I created KlikBaca to help grow interest in reading, especially",
  "minat baca, khususnya di kalangan anak muda, lewat pencarian buku": "among young people, through simpler and more practical",
  "yang lebih mudah dan praktis.": "book searches.",
  "Website ini dikembangkan menggunakan Next.js.":
    "This website was developed using Next.js.",
  "Punya saran atau menemukan bagian yang kurang pas? Kirim pesan kepadaku, aku menerima segala kritik yang membangun.":
    "Have a suggestion or found something that could be better? Send me a message; I welcome constructive feedback.",
  "Punya saran atau menemukan bagian yang kurang pas? Kirim pesan": "Have a suggestion or found something that could be better? Send",
  "kepadaku, aku menerima segala kritik yang membangun.": "me a message; I welcome constructive feedback.",
  "Mari terhubung": "Let's connect",
  "Mencari buku di sini terasa mudah. Katalognya jelas, dan halaman detailnya gampang dipahami.":
    "Finding books here feels easy. The catalog is clear, and the detail page is easy to understand.",
  "Memakai KlikBaca tidak rumit. Cukup cari judulnya, lihat detailnya, lalu lanjut membaca di Open Library.":
    "Using KlikBaca is simple. Just search for the title, view the details, and continue reading on Open Library.",
  "Tampilannya rapi dan cepat dibuka. Hasil pencarian langsung menampilkan sampul buku, jadi mudah mengenali buku yang dicari.":
    "The interface is tidy and loads quickly. Search results show book covers right away, making the book easy to recognize.",
  "Desainnya bersih dan mudah dibaca. Menu dan kolom pencariannya sederhana, jadi tidak perlu bingung mencari ke mana-mana.":
    "The design is clean and easy to read. The menu and search box are simple, so you never have to wonder where to go.",
  "Sebagai murid SMK, saya terbantu dengan katalog dan sampul bukunya. Pelajar bisa mencari bacaan sendiri dengan mudah.":
    "As a vocational high school student, I find the catalog and book covers helpful. Students can find their own reading material easily.",
  "Informasi buku tersaji dengan jelas: sampul, penulis, dan sinopsis. Ini memudahkan santri dan guru mengenali buku sebelum membacanya.":
    "Book information is presented clearly: covers, authors, and synopses. This helps students and teachers recognize books before reading them.",
  "Situs ini mengajak siapa saja untuk lebih dekat dengan buku. Mencari bacaan jadi mudah, dan bagian FAQ menjawab hal-hal yang sering ditanyakan.":
    "This site invites everyone to get closer to books. Finding reading material is easy, and the FAQ answers common questions.",
  "Siswa SMK": "Vocational High School Student",
  "Bagaimana cara mencari buku di katalog?": "How do I search for books in the catalog?",
  "Ketik judul, nama penulis, atau topik di kolom pencarian, lalu tekan Enter. Katalog akan menampilkan daftar buku beserta sampul, penulis, dan tahun terbitnya.":
    "Type a title, author, or topic in the search box, then press Enter. The catalog will show books with covers, authors, and publication years.",
  "Dari mana data buku di katalog ini berasal?": "Where does the catalog data come from?",
  "Data buku dan sampulnya diambil dari Open Library, sumber terbuka yang memuat jutaan judul dari seluruh dunia. Katalog ini membantu kamu mengenali sebuah buku sebelum memutuskan membacanya.":
    "Book data and covers come from Open Library, an open source containing millions of titles worldwide. This catalog helps you recognize a book before deciding to read it.",
  "Apakah buku di katalog ini tersedia di rak perpustakaan tertentu?":
    "Is a book in this catalog available on a specific library shelf?",
  "Tidak otomatis. KlikBaca bukan katalog satu perpustakaan fisik, melainkan menampilkan data dari Open Library. Untuk memastikan ketersediaan buku di perpustakaan tertentu, tanyakan langsung ke petugasnya.":
    "Not automatically. KlikBaca is not the catalog of one physical library; it displays data from Open Library. To confirm availability at a particular library, ask a librarian directly.",
  "Bisakah membaca bukunya langsung di situs ini?": "Can I read books directly on this site?",
  "Belum bisa. KlikBaca menampilkan informasi buku seperti judul, penulis, sampul, dan sinopsis. Untuk membacanya, pilih Baca selengkapnya di halaman detail untuk membuka Open Library. Sebagian buku di sana bisa dibaca atau dipinjam secara digital.":
    "Not yet. KlikBaca displays book information such as titles, authors, covers, and synopses. To read a book, choose Read more on the detail page to open Open Library. Some books there can be read or borrowed digitally.",
  "Tangan memegang tumpukan buku": "Hand holding a stack of books",
  "Katalog KlikBaca di smartphone": "KlikBaca catalog on a smartphone",
  "Arsitektur perpustakaan": "Library architecture",
  "Ruang baca perpustakaan": "Library reading room",
  "Ilustrasi pembaca mencari buku": "Illustration of a reader searching for books",
  "Foto Ahza Kamil Waldan Abbasy": "Photo of Ahza Kamil Waldan Abbasy",
  "Foto ": "Photo ",
  "Sampul ": "Cover ",
  "Buku Terpopuler": "Popular Books",
  "Buku yang sedang ramai di Open Library ": "Books that are trending on Open Library ",
  ". Klik sampul untuk melihat detailnya.": ". Click a cover to view details.",
  "Pilih periode tren": "Choose trending period",
  "Hari ini": "Today",
  "Minggu ini": "This week",
  "Bulan ini": "This month",
  "hari ini": "today",
  "minggu ini": "this week",
  "bulan ini": "this month",
  "Daftar tren belum bisa dimuat. Periksa koneksi internet, lalu pilih periode lagi.":
    "The trending list could not be loaded. Check your internet connection, then choose a period again.",
  "Belum ada data tren untuk periode ini.": "No trending data is available for this period.",
  "Tanpa judul": "Untitled",
  "Penulis tidak diketahui": "Unknown author",
  "buku tanpa judul": "untitled book",
  "Kembali ke pencarian": "Back to search",
  "Memuat detail buku...": "Loading book details...",
  "Deskripsi untuk buku ini belum tersedia.": "A description for this book is not available yet.",
  "Informasi terbit tidak tersedia": "Publication information is not available",
  "Genre: ": "Genre: ",
  Halaman: "Pages",
  Rating: "Rating",
  Bahasa: "Language",
  "KlikBaca beranda": "KlikBaca home",
  "Cari buku": "Search books",
  "Cari judul, penulis, atau topik...": "Search by title, author, or topic...",
  "Buka menu": "Open menu",
  "Tutup menu": "Close menu",
  "Navigasi utama": "Main navigation",
  "Pilih bahasa": "Choose language",
  tentang: "about",
  fitur: "features",
  penggunaan: "how it works",
  Kontak: "Contact",
  Layanan: "Services",
  Tren: "Trends",
  Tentang: "About",
  "Tutup navigasi": "Close navigation",
  "Navigasi dashboard": "Dashboard navigation",
  "Perluas sidebar": "Expand sidebar",
  "Ciutkan sidebar": "Collapse sidebar",
  "Menu utama": "Main menu",
  Simpan: "Save",
  "Topik populer": "Popular topics",
  "Koleksi Buku": "Book Collection",
  "Buku Favorit": "Favorite Books",
  "Kelola koleksi dan daftar bacaanmu.": "Manage your collection and reading list.",
  "Dashboard katalog buku KlikBaca": "KlikBaca book catalog dashboard",
  "Buku ditemukan": "Books found",
  Ditampilkan: "Displayed",
  "Sumber katalog": "Catalog source",
  "Ringkasan katalog": "Catalog summary",
  "Hasil katalog": "Catalog results",
  "Buku tersedia dari Open Library": "Books available from Open Library",
  "Mulai dengan pencarian buku": "Start with a book search",
  "Judul dalam pencarian ini": "Titles in this search",
  "Temukan bacaan berikutnya": "Find your next read",
  "Tersimpan di perangkat ini": "Saved on this device",
  "Ruang baca KlikBaca": "KlikBaca reading room",
  "Jelajahi katalog terbuka dan simpan buku yang ingin kamu baca.":
    "Explore the open catalog and save books you want to read.",
  "Jelajahi buku": "Browse books",
  "Tampilkan ringkas": "Show less",
  "Muat lebih banyak": "Load more",
  "Terjadi kesalahan saat mengambil data. Periksa koneksi internet lalu coba lagi.":
    "An error occurred while loading data. Check your internet connection and try again.",
  "Masukkan kata kunci di kolom pencarian untuk menampilkan buku.":
    "Enter a keyword in the search box to show books.",
  "Penulis dalam hasil": "Authors in results",
  "Pilih nama untuk mencari buku lainnya.": "Choose a name to search for more books.",
  "Panel katalog": "Catalog panel",
  "Buku dan detailnya berasal dari Open Library.":
    "Books and details come from Open Library.",
  "Kunjungi Open Library": "Visit Open Library",
  "Lanjut dijelajahi": "Keep exploring",
  "Buku lain dari hasil ini": "Other books from these results",
  "Hasil buku berikutnya akan muncul setelah kamu mencari.":
    "More book results will appear after you search.",
  "Temukan buku favoritmu": "Find your favorite books",
  "Simpan bacaan yang ingin kamu ingat.": "Save the reads you want to remember.",
  "buku tersimpan": "saved books",
  "Buka buku favorit": "Open favorite books",
  "Koleksi buku": "Book collection",
  "Kelola buku pribadi yang ingin kamu catat.":
    "Manage personal books you want to record.",
  "Tambah buku": "Add book",
  "Edit buku": "Edit book",
  "Tambah buku baru": "Add new book",
  "Judul buku": "Book title",
  Penulis: "Author",
  "Tahun terbit": "Publication year",
  Catatan: "Notes",
  Batal: "Cancel",
  "Simpan perubahan": "Save changes",
  "Simpan buku": "Save book",
  "Cari di koleksi...": "Search collection...",
  "Cari di koleksi buku": "Search in book collection",
  Edit: "Edit",
  Hapus: "Delete",
  "Tidak ada buku yang cocok dengan pencarian.":
    "No books match your search.",
  "Koleksimu masih kosong. Tambahkan buku untuk mulai mencatat.":
    "Your collection is empty. Add a book to start recording.",
  "Kumpulan buku yang kamu simpan di browser ini.":
    "The books you saved in this browser.",
  "Belum ada buku tersimpan. Simpan buku dari katalog untuk melihatnya di sini.":
    "No books are saved yet. Save books from the catalog to see them here.",
  "Checklist & workflow": "Checklist & workflow",
  "Pantau dan perbarui progres tugas.":
    "Monitor and update task progress.",
  "Cari, filter, dan urutkan item workplace.":
    "Search, filter, and sort workplace items.",
  "Progres penyelesaian": "Completion progress",
  "Tambah tugas...": "Add task...",
  "Nama tugas baru": "New task name",
  "Filter status": "Status filter",
  Semua: "All",
  "Belum dimulai": "Not started",
  "Sedang berjalan": "In progress",
  Selesai: "Completed",
  Nama: "Name",
  "Kategori / detail": "Category / details",
  Status: "Status",
  "Proses penyelesaian": "Completion progress",
  "Tidak ada item yang cocok dengan pencarian atau filter ini.":
    "No items match this search or filter.",
  "Data lokal tidak dapat dibaca. Periksa penyimpanan browser.":
    "Local data could not be read. Check browser storage.",
  "Data lokal tidak dapat dimuat. Periksa penyimpanan browser.":
    "Local data could not be loaded. Check browser storage.",
  "Perubahan belum tersimpan di browser ini.":
    "Changes have not been saved in this browser.",
  "Katalog Perpustakaan": "Book Catalog",
  "Buku tersimpan": "Saved books",
  "Hapus dari daftar simpan": "Remove from saved list",
  "Koleksi Buku workspace": "Book Collection workspace",
  "Buku Favorit workspace": "Favorite Books workspace",
  "Cari di Koleksi Buku...": "Search in Book Collection...",
  "Cari di Buku Favorit...": "Search in Favorite Books...",
  "Cari di Koleksi Buku": "Search in Book Collection",
  "Cari di Buku Favorit": "Search in Favorite Books",
  "Tinggi": "High",
  "Sedang": "Medium",
  "Rendah": "Low",
  "Tugas workspace": "Workspace task",
  "Tugas baru menunggu pembaruan dan kolaborasi tim.":
    "A new task awaits updates and team collaboration.",
  "Review hasil pencarian": "Review search results",
  "Periksa relevansi judul dan penulis": "Check title and author relevance",
  "Periksa sampul buku": "Check book covers",
  Katalog: "Catalog",
  "Validasi sampul yang ditampilkan": "Validate displayed covers",
  "Perbarui FAQ katalog": "Update catalog FAQ",
  Konten: "Content",
  "Pastikan panduan pencarian tetap jelas":
    "Ensure search guidance remains clear",
  "Pantau integrasi Open Library": "Monitor Open Library integration",
  Operasional: "Operations",
  "Pastikan data buku berhasil dimuat": "Ensure book data loads successfully",
  "Susun prioritas fitur katalog": "Arrange catalog feature priorities",
  "Pilih perbaikan berdampak tinggi untuk pembaca":
    "Choose high-impact improvements for readers",
  "Analisis permintaan pencarian": "Analyze search requests",
  "Kelompokkan topik yang sering dicari":
    "Group frequently searched topics",
  "Review kandidat kontributor": "Review contributor candidates",
  "Rangkum pengalaman dan kecocokan peran":
    "Summarize experience and role fit",
  "Siapkan checklist peluncuran": "Prepare launch checklist",
  "Periksa konten dan tautan sebelum publikasi":
    "Check content and links before publishing",
  "Validasi status fitur pencarian": "Validate search feature status",
  "Pastikan pencarian dan detail buku berfungsi":
    "Ensure search and book details work",
  "Susun kebutuhan peran berikutnya": "Outline the next role requirements",
  "Identifikasi kebutuhan kolaborasi tim":
    "Identify team collaboration needs",
  "Review ringkasan pendanaan": "Review funding summary",
  "Siapkan ringkasan untuk ditinjau tim":
    "Prepare a summary for team review",
  "KlikBaca - Katalog Buku": "KlikBaca - Book Catalog",
  "Cari buku - KlikBaca": "Search books - KlikBaca",
  "Detail buku - KlikBaca": "Book details - KlikBaca",
  "Tambah tugas": "Add task",
  "+ Tugas": "+ Task",
};

const translationPatterns: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
  [/^Buku tersimpan$/, () => "Saved books"],
  [/^(\d+) buku tersimpan$/, (match) => `${match[1]} saved books`],
  [/^Foto (.+)$/, (match) => `Photo ${match[1]}`],
  [/^Sampul (.+)$/, (match) => `Cover ${match[1]}`],
  [/^Genre: (.+)$/, (match) => `Genre: ${match[1]}`],
  [/^Hapus (.+) dari daftar simpan$/, (match) => `Remove ${match[1]} from saved list`],
  [/^Simpan (.+) ke daftar simpan$/, (match) => `Save ${match[1]} to saved list`],
  [/^Tandai (.+) sebagai belum selesai$/, (match) => `Mark ${match[1]} as incomplete`],
  [/^Tandai (.+) sebagai selesai$/, (match) => `Mark ${match[1]} as completed`],
  [/^Edit nama tugas (.+)$/, (match) => `Edit task name ${match[1]}`],
  [/^Cari di (.+)\.\.\.$/, (match) => `Search in ${match[1]}...`],
  [/^Cari di (.+)$/, (match) => `Search in ${match[1]}`],
  [/^(.+) workspace$/, (match) => `${match[1]} workspace`],
  [/^(\d+) dari (\d+) item$/, (match) => `${match[1]} of ${match[2]} items`],
  [/^Tidak ada buku untuk “(.+)”. Coba kata kunci lain.$/, (match) => `No books found for “${match[1]}”. Try another keyword.`],
  [/^Hapus “(.+)” dari koleksi\?$/, (match) => `Delete “${match[1]}” from the collection?`],
  [/^Hapus tugas “(.+)”\?$/, (match) => `Delete task “${match[1]}”?`],
  [/^Belum ada tugas di “(.+)”. Tambahkan tugas baru untuk mulai berkolaborasi.$/, (match) => `No tasks yet in “${match[1]}”. Add a new task to start collaborating.`],
  [/^Belum ada data di (.+)\.$/, (match) => `No data yet in ${match[1]}.`],
];

const originalText = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<
  Element,
  Map<string, string>
>();
let originalDocumentTitle: string | undefined;
let translatedDocumentTitle: string | undefined;

function translateValue(value: string) {
  const leading = value.match(/^\s*/)?.[0] ?? "";
  const trailing = value.match(/\s*$/)?.[0] ?? "";
  const trimmed = value.trim();
  if (!trimmed) return value;

  const translated = translations[trimmed];
  if (translated) return `${leading}${translated}${trailing}`;

  for (const [pattern, replace] of translationPatterns) {
    const match = trimmed.match(pattern);
    if (match) return `${leading}${replace(match)}${trailing}`;
  }

  return value;
}

function translatePage(language: Language) {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
  );

  let node = walker.nextNode();
  while (node) {
    const textNode = node as Text;
    const parentTag = textNode.parentElement?.tagName;
    if (parentTag !== "SCRIPT" && parentTag !== "STYLE") {
      const original = originalText.get(textNode) ?? textNode.nodeValue ?? "";
      if (!originalText.has(textNode)) originalText.set(textNode, original);

      const next =
        language === "id" ? original : translateValue(original);
      if (textNode.nodeValue !== next) textNode.nodeValue = next;
    }
    node = walker.nextNode();
  }

  const attributeNames = ["aria-label", "title", "placeholder", "alt"];
  document.querySelectorAll("*").forEach((element) => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }

    attributeNames.forEach((attributeName) => {
      const current = element.getAttribute(attributeName);
      if (current === null) return;
      const original =
        originals.get(attributeName) ?? current;
      if (!originals.has(attributeName)) {
        originals.set(attributeName, original);
      }
      const next =
        language === "id" ? original : translateValue(original);
      if (current !== next) element.setAttribute(attributeName, next);
    });
  });
}

function translateDocumentTitle(language: Language) {
  const current = document.title;
  if (language === "id") {
    if (
      originalDocumentTitle !== undefined &&
      current === translatedDocumentTitle
    ) {
      document.title = originalDocumentTitle;
    }
    return;
  }

  if (current === translatedDocumentTitle) return;
  const translated = translateValue(current);
  if (translated !== current) {
    originalDocumentTitle = current;
    translatedDocumentTitle = translated;
    document.title = translated;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("id");
  const languageRef = useRef<Language>("id");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("klikbaca-language");
    let frameId: number | undefined;
    if (savedLanguage === "id" || savedLanguage === "en") {
      frameId = window.requestAnimationFrame(() => setLanguage(savedLanguage));
    }

    return () => {
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    languageRef.current = language;
    document.documentElement.lang = language;
    translatePage(language);
    translateDocumentTitle(language);
  }, [language]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      translatePage(languageRef.current);
      translateDocumentTitle(languageRef.current);
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["aria-label", "title", "placeholder", "alt"],
    });

    return () => observer.disconnect();
  }, []);

  const changeLanguage = useCallback((nextLanguage: Language) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem("klikbaca-language", nextLanguage);
  }, []);

  const value = useMemo(
    () => ({ language, changeLanguage }),
    [language, changeLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
