"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/screening", label: "Screening Center" },
  { href: "/patient", label: "Patient Track" },
  { href: "/educare", label: "EduCare" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${className}`}>
      {/* Mark: the sector of an ultrasound field of view. */}
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path d="M9.6 3 A4 4 0 0 0 14.4 3 L22 17 A12 12 0 0 1 2 17 Z" className="fill-rose" />
      </svg>
      BERSERI
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      pathname === href ? "text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg text-ink" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link
            href="/detect"
            className="rounded-md bg-rose px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            Deteksi sekarang
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-surface md:hidden"
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-paper md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {[{ href: "/", label: "Beranda" }, ...LINKS].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`border-b border-line py-3 ${linkClass(l.href)}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/detect"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-md bg-rose px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Deteksi sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
