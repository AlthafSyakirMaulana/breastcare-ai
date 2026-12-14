"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Workbench from "@/components/Workbench";

const OUTPUTS = [
  { title: "Klasifikasi", desc: "Normal, Jinak, atau Ganas, dengan probabilitas tiap kategori." },
  { title: "Confidence score", desc: "Tingkat keyakinan model terhadap kategori teratas." },
  { title: "Segmentasi lesi", desc: "Overlay area yang menjadi perhatian model, yang dapat dibandingkan dengan citra asli." },
];

export default function ScreeningPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 pb-20 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Screening Center</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          Untuk tenaga kesehatan: unggah citra USG payudara pasien untuk dianalisis sebelum ditinjau secara klinis.
        </p>

        <div className="mt-10">
          <Workbench
            actionLabel="Analisis dengan AI"
            aside={
              <div className="rounded-xl border border-line bg-surface p-6">
                <h2 className="font-bold">Yang Anda terima</h2>
                <dl className="mt-4 divide-y divide-line">
                  {OUTPUTS.map((o) => (
                    <div key={o.title} className="py-3 first:pt-0 last:pb-0">
                      <dt className="font-semibold">{o.title}</dt>
                      <dd className="text-sm text-muted">{o.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            }
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
