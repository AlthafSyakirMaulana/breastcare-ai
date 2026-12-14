import Link from "next/link";
import { Wordmark } from "./Navbar";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="max-w-md">
          <Wordmark className="text-lg text-ink" />
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Breast Early Risk Screening Intelligence. Purwarupa pendukung skrining kanker payudara dari citra USG.
            Hasil analisis bukan diagnosis medis dan harus ditinjau oleh tenaga kesehatan.
          </p>
        </div>

        <nav aria-label="Layanan" className="flex flex-col gap-2.5 text-sm">
          <Link href="/detect" className="text-muted hover:text-ink">Deteksi cepat</Link>
          <Link href="/screening" className="text-muted hover:text-ink">Screening Center</Link>
          <Link href="/patient" className="text-muted hover:text-ink">Patient Track</Link>
          <Link href="/educare" className="text-muted hover:text-ink">EduCare</Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted sm:px-8">
          &copy; {new Date().getFullYear()} BERSERI
        </p>
      </div>
    </footer>
  );
}
