import Image from "next/image";
import Link from "next/link";
import LandingAnimations from "./component/LandingAnimations";
import TrendingBooks from "./component/TrendingBooks";

const testimonials = [
  {
    name: "Muhammad Arfa Maulana",
    role: "Programmer Enthusiast",
    image: "arfa.png",
    quote:
      "Mencari buku di sini terasa mudah. Katalognya jelas, dan halaman detailnya gampang dipahami.",
  },
  {
    name: "Jaisya Faith Aqil Althaf",
    role: "Programmer Enthusiast",
    image: "aqil.png",
    quote:
      "Memakai KlikBaca tidak rumit. Cukup cari judulnya, lihat detailnya, lalu lanjut membaca di Open Library.",
  },
  {
    name: "Abdul Hafizh",
    role: "Full-Stack Developer",
    image: "abdul.jpeg",
    quote:
      "Tampilannya rapi dan cepat dibuka. Hasil pencarian langsung menampilkan sampul buku, jadi mudah mengenali buku yang dicari.",
  },
  {
    name: "Ahsan",
    role: "Cyber Security",
    image: "ahson.png",
    quote:
      "Desainnya bersih dan mudah dibaca. Menu dan kolom pencariannya sederhana, jadi tidak perlu bingung mencari ke mana-mana.",
  },
  {
    name: "Abiyoga Razqa Subagyo",
    role: "Siswa SMK",
    image: "razqa.png",
    quote:
      "Sebagai murid SMK, saya terbantu dengan katalog dan sampul bukunya. Pelajar bisa mencari bacaan sendiri dengan mudah.",
  },
  {
    name: "IDN Boarding School Solo",
    role: "Islamic Development Network",
    image: "idn.png",
    quote:
      "Informasi buku tersaji dengan jelas: sampul, penulis, dan sinopsis. Ini memudahkan santri dan guru mengenali buku sebelum membacanya.",
  },
  {
    name: "Muhammad Said Hilmi",
    role: "Network Engineer",
    image: "hilmi.png",
    quote:
      "Situs ini mengajak siapa saja untuk lebih dekat dengan buku. Mencari bacaan jadi mudah, dan bagian FAQ menjawab hal-hal yang sering ditanyakan.",
  },
];

const questions = [
  {
    question: "Bagaimana cara mencari buku di katalog?",
    answer:
      "Ketik judul, nama penulis, atau topik di kolom pencarian, lalu tekan Enter. Katalog akan menampilkan daftar buku beserta sampul, penulis, dan tahun terbitnya.",
  },
  {
    question: "Dari mana data buku di katalog ini berasal?",
    answer:
      "Data buku dan sampulnya diambil dari Open Library, sumber terbuka yang memuat jutaan judul dari seluruh dunia. Katalog ini membantu kamu mengenali sebuah buku sebelum memutuskan membacanya.",
  },
  {
    question: "Apakah buku di katalog ini tersedia di rak perpustakaan tertentu?",
    answer:
      "Tidak otomatis. KlikBaca bukan katalog satu perpustakaan fisik, melainkan menampilkan data dari Open Library. Untuk memastikan ketersediaan buku di perpustakaan tertentu, tanyakan langsung ke petugasnya.",
  },
  {
    question: "Bisakah membaca bukunya langsung di situs ini?",
    answer:
      "Belum bisa. KlikBaca menampilkan informasi buku seperti judul, penulis, sampul, dan sinopsis. Untuk membacanya, pilih Baca selengkapnya di halaman detail untuk membuka Open Library. Sebagian buku di sana bisa dibaca atau dipinjam secara digital.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="background" id="beranda">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Cari buku yang kamu inginkan dengan lebih{" "}
              <span className="rotator" id="heroRotator" aria-hidden="true">
                <span className="rw" data-scene="select" data-hold="4000">
                  <i className="rw-hl" />
                  <span className="rw-text">mudah</span>
                  <span className="rw-bar">
                    <b>B</b><i>I</i><u>U</u><s>S</s>
                    <span><span className="rw-swatch" /></span>
                  </span>
                  <span className="rw-fill">
                    <span className="rw-fill-dot" />
                    4F46E5<span className="rw-fill-op">100%</span>
                  </span>
                  <span className="rw-tag t-pink">Pembaca</span>
                </span>
                <span className="rw" data-scene="circle" data-hold="3600">
                  <span className="rw-text">cepat</span>
                  <svg
                    className="rw-ring"
                    viewBox="0 0 260 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      pathLength="1"
                      d="M150 12C215 8 250 30 248 52C246 78 190 92 130 90C62 88 14 74 16 50C18 24 70 10 130 10C160 10 190 14 205 22"
                    />
                  </svg>
                  <span className="rw-tag t-amber">Penulis</span>
                </span>
                <span className="rw rw-orange" data-scene="cursors" data-hold="3000">
                  <span className="rw-text">praktis</span>
                  <span className="rw-tag t-blue">Pembaca</span>
                  <span className="rw-tag t-pink t-2">Pustakawan</span>
                  <span className="rw-tag t-amber t-3">Penulis</span>
                </span>
                <span className="rw rw-plain" data-scene="cursors" data-hold="2400">
                  <span className="rw-text">nyaman</span>
                  <span className="rw-tag t-blue">Pembaca</span>
                </span>
              </span>
            </h1>
            <p className="hero-subtitle">
              Telusuri katalog buku dari Open Library berdasarkan judul,
              penulis, atau topik. Lihat detailnya, lalu baca selengkapnya di
              sumber resmi.
            </p>
            <Link href="#layanan" className="btn-platform-cta">
              Mulai menjelajah <span className="btn-arrow">&rarr;</span>
            </Link>
          </div>
          <div className="hero-image">
            <Image
              src="/image/aset tangan.jpg"
              alt="Tangan memegang tumpukan buku"
              className="image"
              width={1200}
              height={900}
              priority
            />
          </div>
        </div>
      </section>

      <section className="about-platform-section" id="about">
        <div className="about-platform-container">
          <div className="about-platform-header">
            <h2 className="about-platform-title">Apa Itu KlikBaca?</h2>
            <p className="about-platform-subtitle">
              Tak kenal maka tak sayang, kenalan dulu yuk dengan platform kami.
            </p>
          </div>
          <div className="about-platform-grid">
            <div className="about-platform-visual">
              <div className="phone-mockup">
            
                <div className="phone-screen">
                  <Image
                    src="/image/mockup hp.jpg"
                    alt="Katalog KlikBaca di smartphone"
                    className="phone-screen-img"
                    width={650}
                    height={1300}
                  />
                </div>
              </div>
            </div>
            <div className="about-platform-content">
              <div className="platform-desc-card">
                <p className="platform-text">
                  <strong>KlikBaca</strong> adalah website katalog buku yang
                  memudahkan siapa saja menelusuri bacaan berdasarkan judul,
                  penulis, atau topik sebelum membacanya.
                </p>
                <p className="platform-text">
                  Platform ini dapat diakses dari mana saja melalui ponsel
                  maupun komputer, tanpa mengharuskan pengguna menginstal
                  aplikasi tambahan.
                </p>
              </div>
              <div className="platform-action-row">
                <Link href="#layanan" className="btn-platform-cta">
                  <span>Selengkapnya</span>
                  <span className="btn-arrow">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-grid-section" id="fitur">
        <div className="features-container">
          <div className="features-top-grid">
            <h2 className="features-main-title">
              Fitur utama untuk pengalaman membaca lebih baik.
            </h2>
            <div className="features-side-col">
              <p className="features-side-desc">
                Kami menyajikan katalog yang rapi dan mudah diakses kapan saja
                untuk mendukung pencarian referensi buku kamu.
              </p>
              <Link href="#layanan" className="features-btn">
                <span>Lihat layanan</span>
                <span className="btn-arrow">&rsaquo;</span>
              </Link>
            </div>
          </div>
          <div className="features-bottom-grid">
            <article className="feature-card">
              <div className="card-icon" aria-hidden="true">⌕</div>
              <h3 className="card-title">Pencarian Cepat</h3>
              <p className="card-desc">
                Cari buku berdasarkan judul, nama penulis, atau topik dalam
                hitungan detik dengan hasil yang relevan.
              </p>
            </article>
            <article className="feature-card">
              <div className="card-icon" aria-hidden="true">▤</div>
              <h3 className="card-title">Katalog Terbuka</h3>
              <p className="card-desc">
                Data terhubung langsung dengan Open Library untuk menyajikan
                jutaan koleksi bacaan dari seluruh dunia.
              </p>
            </article>
            <article className="feature-card">
              <div className="card-icon" aria-hidden="true">▧</div>
              <h3 className="card-title">Detail &amp; Sampul</h3>
              <p className="card-desc">
                Kenali visual sampul, tahun terbit, dan sinopsis buku secara
                jelas sebelum kamu memutuskan membacanya.
              </p>
            </article>
            <article className="feature-card">
              <div className="card-icon" aria-hidden="true">▤</div>
              <h3 className="card-title">Tautan Sumber Resmi</h3>
              <p className="card-desc">
                Buka halaman buku di Open Library langsung dari halaman detail
                untuk membaca atau meminjam versi digitalnya.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-us-section" id="caraKerja">
        <div className="about-container">
          <h2 className="about-title">Bagaimana Cara Kerjanya</h2>
          <div className="main-banner-wrapper">
            <div className="banner-image-placeholder">
              <Image
                src="/image/architecture_restore_250kb.jpg"
                alt="Arsitektur perpustakaan"
                className="gambar-col"
                width={1600}
                height={700}
              />
            </div>
          </div>
          <div className="statement-grid">
            <h3 className="statement-title">
              KlikBaca dibuat untuk satu hal: membantu siapa saja menemukan
              buku yang dicari, lalu tahu ke mana harus membacanya.
            </h3>
            <p className="statement-text">
              Kami percaya mencari buku seharusnya tidak rumit. Ketik judul,
              penulis, atau topik, dan katalog langsung menampilkan hasilnya.
            </p>
          </div>
          <div className="info-grid-three">
            <div className="info-col">
              <span className="col-label-underline">Kenapa kami membuat ini?</span>
              <p className="col-paragraph">
                Supaya kamu bisa mengenali sebuah buku lebih dulu—lewat sampul,
                penulis, dan sinopsisnya—sebelum memutuskan membacanya.
              </p>
            </div>
            <div className="info-col">
              <span className="col-label-underline">Bagaimana katalog ini bekerja</span>
              <p className="col-paragraph">
                Data buku dan sampulnya diambil langsung dari Open Library,
                katalog terbuka yang memuat jutaan judul dari seluruh dunia.
              </p>
              <p className="col-paragraph">
                Hasil pencarian menampilkan sampul, penulis, dan tahun terbit.
                Klik sampulnya untuk melihat sinopsis dan detail lain, lalu
                pilih Baca selengkapnya untuk membuka halaman buku di Open
                Library.
              </p>
            </div>
            <div className="info-col">
              <div className="side-image-placeholder">
                <Image
                  src="/image/library_restore_250kb.jpg"
                  alt="Ruang baca perpustakaan"
                  className="gambar-col"
                  width={1000}
                  height={700}
                />
              </div>
            </div>
          </div>
          <div className="info-grid-two">
            <div className="info-col">
              <span className="col-label-underline">Apa yang bisa kamu lakukan</span>
              <h3 className="col-heading">
                Cari buku, lihat detailnya, lalu lanjutkan membaca di Open
                Library.
              </h3>
              <p className="col-paragraph">
                Katalog ini bisa dipakai di ponsel maupun komputer, dengan
                tampilan sederhana supaya kamu langsung menemukan buku yang
                dicari.
              </p>
            </div>
            <div className="info-col">
              <span className="col-label-underline">Yang perlu diketahui</span>
              <p className="col-paragraph">
                KlikBaca adalah katalog pencarian, bukan perpustakaan fisik.
                Tidak semua buku bisa dibaca penuh di Open Library: sebagian
                hanya menampilkan informasi metadata, dan sebagian lain dapat
                dipinjam secara digital.
              </p>
              <p className="col-paragraph">
                Kami terus menyempurnakan KlikBaca, merapikan tampilan dan
                memperjelas informasi supaya pencarian semakin nyaman.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="library-services-section" id="layanan">
        <div className="services-header">
          <h2 className="services-title">
            Katalog buku<br />
            Temukan buku yang kamu butuhkan.
          </h2>
        </div>
        <div className="services-grid">
          {[
            ["Pencarian", "Cari judul", "Ketik judul, nama penulis, atau topik, dan temukan buku yang kamu cari dalam hitungan detik."],
            ["Penulis", "Cari penulis", "Ketik nama penulis favoritmu di kolom pencarian dan lihat daftar karya-karyanya."],
            ["Detail", "Lihat detail buku", "Klik sampul untuk melihat sinopsis, tahun terbit, dan informasi lengkap lainnya."],
            ["Sumber", "Baca selengkapnya", "Dari halaman detail, buka Open Library untuk membaca atau meminjam versi digitalnya bila tersedia."],
          ].map(([badge, title, description]) => (
            <article className="service-card" key={title}>
              <div className="card-top-bar">
                <span className="card-badge">{badge}</span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-desc">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TrendingBooks />

      <section className="testimonial-section">
        <h2 className="section-title">Apa yang Mereka Katakan</h2>
        <div className="testimonial-grid">
          {[testimonials.slice(0, 2), testimonials.slice(2, 5), testimonials.slice(5)].map(
            (column, index) => (
              <div className="grid-column" key={index}>
                {column.map((item) => (
                  <article className="card card-text" key={item.name}>
                    <div className="quote-icon" aria-hidden="true">“</div>
                    <div className="user-info">
                      <div
                        className="avatar-placeholder"
                        role="img"
                        aria-label={`Foto ${item.name}`}
                        style={{ backgroundImage: `url("/image/${item.image}")` }}
                      />
                      <div>
                        <h4>{item.name}</h4>
                        <p className="user-role">{item.role}</p>
                      </div>
                    </div>
                    <p className="testimonial-body">{item.quote}</p>
                  </article>
                ))}
              </div>
            ),
          )}
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-container">
          <div className="faq-content">
            <h2 className="section-title">Pertanyaan Umum</h2>
            <p className="section-note">
              Jawaban singkat seputar penggunaan katalog KlikBaca.
            </p>
            <div className="faq-list">
              {questions.map((item) => (
                <details key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="faq-illustration">
            <Image
              src="/image/aset orang.png"
              alt="Ilustrasi pembaca mencari buku"
              width={500}
              height={390}
            />
          </div>
        </div>
      </section>

      <section className="portfolio-profile-section">
        <div className="profile-container">
          <div className="profile-header" id="contact">
            <div className="avatar-wrapper">
              <div className="avatar-placeholder">
                <Image
                  src="/image/IMG_1572.JPG"
                  alt="Foto Ahza Kamil Waldan Abbasy"
                  width={260}
                  height={260}
                />
              </div>
            </div>
            <p className="profile-name">Ahza Kamil Waldan Abbasy</p>
            <h2 className="profile-headline">
              Memudahkan siapa saja{" "}
              <span className="headline-icon" aria-hidden="true">▤</span>{" "}
              menemukan buku yang dicari
            </h2>
          </div>
          <div className="profile-bio">
            <p className="greeting-line">Halo 👋 ʕ•ᴥ•ʔ</p>
            <p>
              Aku pendiri KlikBaca, katalog untuk mencari buku berdasarkan
              judul, penulis, atau topik.
            </p>
            <p>
              Tujuan aku membuat website KlikBaca adalah membantu menumbuhkan
              minat baca, khususnya di kalangan anak muda, lewat pencarian buku
              yang lebih mudah dan praktis.
            </p>
            <p>Website ini dikembangkan menggunakan Next.js.</p>
            <p>
              Punya saran atau menemukan bagian yang kurang pas? Kirim pesan
              kepadaku, aku menerima segala kritik yang membangun.
            </p>
            <div className="connect-block">
              <p className="connect-title">Mari terhubung</p>
              <div className="connect-links">
                <a href="https://www.linkedin.com/in/" target="_blank" rel="noopener noreferrer">
                  <span className="link-icon">in</span> LinkedIn
                </a>
                <a href="mailto:abbasyi102@gmail.com">
                  <span className="link-icon">✉</span> Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LandingAnimations />
    </main>
  );
}
