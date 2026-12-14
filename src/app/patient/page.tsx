"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categoryOf, categoryStyle } from "@/lib/analyze";

const RIWAYAT = [
  { id: 1, tanggal: "15 Juni 2026", hasil: "Normal", confidence: 0.94, status: "Selesai" },
  { id: 2, tanggal: "2 April 2026", hasil: "Jinak", confidence: 0.87, status: "Selesai" },
  { id: 3, tanggal: "10 Januari 2026", hasil: "Normal", confidence: 0.96, status: "Selesai" },
];

const REKOMENDASI = [
  {
    hasil: "Normal",
    title: "Hasil Normal, 15 Juni 2026",
    desc: "Lakukan pemeriksaan rutin setiap 1 sampai 2 tahun sekali. Terapkan pola hidup sehat dan lakukan SADARI secara teratur.",
  },
  {
    hasil: "Jinak",
    title: "Hasil Jinak, 2 April 2026",
    desc: "Konsultasikan hasil ini dengan dokter spesialis. Lakukan pemeriksaan lanjutan seperti USG ulang atau biopsi jika diperlukan.",
  },
];

const JADWAL = [
  { id: 1, tanggal: "20 Juli 2026", jenis: "Kontrol rutin", lokasi: "RS Pusat Nasional", status: "Akan datang" },
  { id: 2, tanggal: "5 September 2026", jenis: "Pemeriksaan lanjutan", lokasi: "Klinik BERSERI", status: "Dijadwalkan" },
];

const TABS = [
  { key: "riwayat", label: "Riwayat pemeriksaan" },
  { key: "rekomendasi", label: "Rekomendasi" },
  { key: "jadwal", label: "Jadwal kontrol" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function HasilTag({ hasil }: { hasil: string }) {
  const s = categoryStyle[categoryOf(hasil)];
  return (
    <span className={`inline-flex items-center gap-2 font-semibold ${s.text}`}>
      <span className={`h-2.5 w-2.5 rounded-sm ${s.bg}`} aria-hidden="true" />
      {hasil}
    </span>
  );
}

export default function PatientPage() {
  const [active, setActive] = useState<TabKey>("riwayat");

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pt-12 pb-20 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Patient Track</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          Riwayat pemeriksaan, rekomendasi tindak lanjut, dan jadwal kontrol Anda di satu tempat.
        </p>
        <p className="mt-2 text-sm text-muted">Data di halaman ini adalah contoh untuk purwarupa.</p>

        <div role="tablist" aria-label="Portal pasien" className="mt-10 flex gap-6 overflow-x-auto border-b border-line">
          {TABS.map((t) => (
            <button
              key={t.key}
              id={`tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={active === t.key}
              aria-controls={`panel-${t.key}`}
              onClick={() => setActive(t.key)}
              className={`-mb-px shrink-0 border-b-2 py-3 text-sm font-semibold transition-colors ${
                active === t.key ? "border-rose text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="mt-6">
          {active === "riwayat" && (
            <div className="overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line text-muted">
                  <tr>
                    <th className="px-5 py-3 font-medium">Tanggal</th>
                    <th className="px-5 py-3 font-medium">Hasil</th>
                    <th className="px-5 py-3 text-right font-medium">Keyakinan model</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {RIWAYAT.map((r) => (
                    <tr key={r.id}>
                      <td className="px-5 py-4 font-medium whitespace-nowrap">{r.tanggal}</td>
                      <td className="px-5 py-4"><HasilTag hasil={r.hasil} /></td>
                      <td className="num px-5 py-4 text-right">{Math.round(r.confidence * 100)}%</td>
                      <td className="px-5 py-4 text-muted">{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {active === "rekomendasi" && (
            <ul className="space-y-4">
              {REKOMENDASI.map((r) => {
                const s = categoryStyle[categoryOf(r.hasil)];
                return (
                  <li key={r.title} className={`rounded-xl border-l-4 bg-surface p-5 ${s.border}`}>
                    <p className="font-semibold">{r.title}</p>
                    <p className="mt-1 leading-relaxed text-muted">{r.desc}</p>
                  </li>
                );
              })}
              <li className="rounded-xl border border-line bg-surface p-5">
                <p className="font-semibold">Rekomendasi umum</p>
                <p className="mt-1 leading-relaxed text-muted">
                  Data pemeriksaan Anda terintegrasi dengan SATUSEHAT. Pantau kesehatan secara berkala melalui portal ini.
                </p>
              </li>
            </ul>
          )}

          {active === "jadwal" && (
            <>
              <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
                {JADWAL.map((j) => (
                  <li key={j.id} className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                    <span className="font-semibold">{j.tanggal}</span>
                    <span>
                      {j.jenis}
                      <span className="block text-sm text-muted">{j.lokasi}</span>
                    </span>
                    <span className="text-sm font-medium text-rose">{j.status}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                Jadwal terintegrasi dengan SATUSEHAT untuk pemantauan kesehatan berkelanjutan.
              </p>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
