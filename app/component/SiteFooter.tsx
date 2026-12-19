import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-brand">
            <h3>KlikBaca</h3>
          </div>
          <div className="footer-links-group">
            <div className="footer-col">
              <ul className="col-menu">
                <li><Link href="/#layanan">Layanan</Link></li>
                <li><Link href="/#tren">Tren</Link></li>
                <li><Link href="/#about">Tentang</Link></li>
                <li><Link href="/#faq">FAQ</Link></li>
                <li><Link href="/#contact">Kontak</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <div className="contact-info">
                <a href="mailto:abbasyi102@gmail.com">abbasyi102@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="bottom-container">
            <span>Indonesia</span>
            <span>&copy; 2026 KlikBaca</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
