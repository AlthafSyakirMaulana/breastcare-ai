"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Workbench from "@/components/Workbench";

const CATEGORIES = [
  { swatch: "bg-normal", name: "Normal", desc: "Tidak tampak kelainan pada citra." },
  { swatch: "bg-jinak", name: "Jinak (benign)", desc: "Tampak massa dengan karakteristik non-kanker." },
  { swatch: "bg-ganas", name: "Ganas (malignant)", desc: "Tampak massa dengan karakteristik kanker." },
];

export default function DetectPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 pb-20 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Deteksi cepat</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          Unggah citra USG payudara. Model akan membacanya dan memasukkannya ke salah satu dari tiga kategori.
        </p>

        <div className="mt-10">
          <Workbench
            restore
            actionLabel="Analisis citra"
            aside={
              <div className="rounded-xl border border-line bg-surface p-6">
                <h2 className="font-bold">Kategori yang dibaca model</h2>
                <ul className="mt-4 divide-y divide-line">
                  {CATEGORIES.map((c) => (
                    <li key={c.name} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                      <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-sm ${c.swatch}`} aria-hidden="true" />
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-sm text-muted">{c.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
