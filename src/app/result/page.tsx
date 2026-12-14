"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  IMAGE_KEY,
  RESULT_KEY,
  categoryOf,
  categoryStyle,
  type Category,
  type ResultData,
} from "@/lib/analyze";

const pct = (n: number) => (n * 100).toFixed(1).replace(".", ",");

const EXPLANATION: Record<Category, string> = {
  normal: "Pola pada citra ini lebih konsisten dengan karakteristik Normal.",
  jinak: "Pola pada citra ini lebih konsisten dengan karakteristik Jinak (benign).",
  ganas: "Pola pada citra ini lebih konsisten dengan karakteristik Ganas (malignant).",
  other: "Model mengembalikan kategori yang tidak dikenali.",
};

const RECOMMENDATION: Record<Category, { desc: string; steps: string[] }> = {
  normal: {
    desc: "Model tidak menemukan kelainan signifikan pada citra USG ini. Tetap lakukan pemeriksaan rutin sesuai anjuran tenaga medis.",
    steps: [
      "Lakukan pemeriksaan rutin setiap 1 sampai 2 tahun sekali.",
      "Terapkan pola hidup sehat dan seimbang.",
      "Lakukan SADARI (periksa payudara sendiri) secara teratur.",
      "Konsultasikan dengan dokter jika ada perubahan.",
    ],
  },
  jinak: {
    desc: "Model menemukan massa dengan karakteristik jinak (non-kanker). Pemeriksaan lanjutan oleh tenaga medis tetap diperlukan untuk konfirmasi.",
    steps: [
      "Konsultasikan hasil ini dengan dokter spesialis.",
      "Lakukan pemeriksaan lanjutan seperti USG ulang atau biopsi jika diperlukan.",
      "Pantau perkembangan secara berkala.",
      "Sebagian besar massa jinak tidak berbahaya, tetapi tetap perlu dipantau.",
    ],
  },
  ganas: {
    desc: "Model menemukan pola yang mengarah pada massa ganas (kanker). Hasil ini perlu segera ditindaklanjuti untuk diagnosis dan penanganan.",
    steps: [
      "Segera konsultasi dengan dokter spesialis onkologi.",
      "Lakukan pemeriksaan lanjutan seperti biopsi atau MRI.",
      "Ikuti rencana pengobatan yang direkomendasikan dokter.",
      "Libatkan keluarga dan tenaga medis sebagai pendamping.",
    ],
  },
  other: { desc: "", steps: [] },
};

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<ResultData | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [view, setView] = useState<"original" | "overlay">("original");

  useEffect(() => {
    const savedResult = localStorage.getItem(RESULT_KEY);
    const savedImage = localStorage.getItem(IMAGE_KEY);
    if (!savedResult || !savedImage) {
      router.push("/detect");
      return;
    }
    // Read after mount: localStorage does not exist during server rendering.
    const frame = requestAnimationFrame(() => {
      setResult(JSON.parse(savedResult));
      setImage(savedImage);
    });
    return () => cancelAnimationFrame(frame);
  }, [router]);

  if (!result || !image) return null;

  const cat = categoryOf(result.topResult.label);
  const style = categoryStyle[cat];
  const rec = RECOMMENDATION[cat];
  const overlay = result.overlayBase64 ?? result.maskBase64;
  const shown = view === "overlay" && overlay ? `data:image/png;base64,${overlay}` : image;

  const date = new Date(result.timestamp).toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const restart = () => {
    localStorage.removeItem(IMAGE_KEY);
    localStorage.removeItem(RESULT_KEY);
    router.push("/detect");
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 pb-20 sm:px-8">
        <p className="text-sm text-muted">Dianalisis {date}</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Hasil deteksi</h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Image */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl bg-screen text-screen-text">
              <div className="flex items-center justify-between border-b border-screen-line px-4 py-2 text-xs">
                <span>{view === "overlay" ? "Overlay area perhatian model" : "Citra USG asli"}</span>
                {overlay && (
                  <div role="group" aria-label="Tampilan citra" className="flex rounded-md bg-screen-2 p-0.5">
                    {(
                      [
                        ["original", "Asli"],
                        ["overlay", "Area perhatian"],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setView(key)}
                        aria-pressed={view === key}
                        className={`rounded px-2.5 py-1 transition-colors ${
                          view === key ? "bg-screen-text text-screen" : "text-screen-text hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shown} alt={view === "overlay" ? "Overlay segmentasi area perhatian" : "Citra USG asli"} className="aspect-[4/3] w-full object-contain" />
            </div>
            <p className="mt-3 text-sm text-muted">
              {overlay
                ? "Area berwarna menunjukkan bagian citra yang menjadi perhatian model. Ini bukan batas lesi klinis yang pasti."
                : "Visualisasi area perhatian belum tersedia untuk citra ini."}
            </p>
          </div>

          {/* Verdict */}
          <div className="flex min-w-0 flex-col gap-6">
            <section className={`rounded-xl border-l-4 p-6 ${style.wash} ${style.border}`}>
              <div className={style.text}>
                <p className="text-sm font-semibold">Model mengarah ke kategori</p>
                <p className="mt-1 text-4xl font-extrabold tracking-tight">{style.name}</p>
              </div>
              <p className="mt-4 leading-relaxed text-ink">
                {EXPLANATION[cat]} Hasil perlu ditinjau bersama pemeriksaan klinis oleh tenaga kesehatan.
              </p>
              <p className="mt-4 text-sm text-muted">
                Keyakinan model <span className="num text-base font-bold text-ink">{pct(result.topResult.confidence)}%</span>
              </p>
            </section>

            <section className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-bold">Probabilitas tiap kategori</h2>
              <ul className="mt-4 space-y-4">
                {result.results.map((item) => {
                  const s = categoryStyle[categoryOf(item.label)];
                  return (
                    <li key={item.label}>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className="num font-semibold">{pct(item.confidence)}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-sm bg-paper">
                        <div className={`h-full origin-left ${s.bg}`} style={{ transform: `scaleX(${item.confidence})` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>

        {/* Recommendation */}
        {rec.steps.length > 0 && (
          <section className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="text-2xl font-bold tracking-tight">Rekomendasi tindak lanjut</h2>
            <div>
              <p className="leading-relaxed text-muted">{rec.desc}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {rec.steps.map((step) => (
                  <li key={step} className="flex gap-3 py-3">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.bg}`} aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mt-12 rounded-xl border border-jinak/30 bg-jinak-wash p-6">
          <h2 className="font-bold text-jinak">Bukan diagnosis medis</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink">
            Hasil ini bersifat indikatif dan hanya alat bantu awal. Konsultasikan dengan dokter spesialis untuk diagnosis
            dan penanganan yang tepat. BERSERI adalah purwarupa pendukung skrining dan tidak boleh dijadikan dasar
            keputusan pengobatan secara mandiri.
          </p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restart}
            className="rounded-md bg-rose px-6 py-3 font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            Analisis citra lain
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-md border border-line-strong px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
          >
            Kembali ke beranda
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
