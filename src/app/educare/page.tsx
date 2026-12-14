"use client";

import { useState, type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { educare2045Data as data } from "@/data/educare2045";

const fmt = (n: number) => n.toLocaleString("id-ID");
const growth = (n: number) => `+${n.toLocaleString("id-ID")}%`;

const PRIORITIES = [
  { cluster: 0, label: "Prioritas sangat tinggi", swatch: "bg-p0", items: data.priorities.veryHigh },
  { cluster: 1, label: "Prioritas tinggi", swatch: "bg-p1", items: data.priorities.high },
  { cluster: 2, label: "Prioritas menengah", swatch: "bg-p2", items: data.priorities.medium },
  { cluster: 3, label: "Prioritas relatif rendah", swatch: "bg-p3", items: data.priorities.relativelyLow },
];

const RECOMMENDATIONS = [
  {
    title: "Perkuat skrining di wilayah prioritas",
    desc: "Provinsi berprioritas sangat tinggi dan tinggi perlu penguatan fasilitas skrining, tenaga kesehatan, dan alur rujukan agar temuan awal tidak terputus.",
  },
  {
    title: "Edukasi faktor risiko sejak dini",
    desc: "Sosialisasikan faktor biologis, reproduksi, dan gaya hidup melalui platform digital dan tenaga kesehatan komunitas.",
  },
  {
    title: "Integrasikan data skrining nasional",
    desc: "Data pemeriksaan SADANIS dan tindak lanjut perlu berada dalam satu sistem untuk memantau cakupan, kesenjangan layanan, dan patient loss secara real-time.",
  },
  {
    title: "Dukung inovasi AI untuk skrining",
    desc: "AI dapat membantu tenaga kesehatan mempercepat identifikasi awal dan memprioritaskan pasien, terutama di daerah dengan keterbatasan radiolog.",
  },
];

function Section({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-line py-14">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function EduCarePage() {
  const [showRange, setShowRange] = useState(false);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 pb-10 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">EduCare</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Kanker payudara di Indonesia dalam angka: kondisi 2022, proyeksi hingga 2045, dan wilayah yang perlu
          diprioritaskan.
        </p>

        <dl className="mt-10 mb-14 grid gap-8 sm:grid-cols-3">
          {[
            { value: fmt(data.nationalSnapshot2022.newCases), label: "kasus baru pada 2022" },
            { value: fmt(data.nationalSnapshot2022.deaths), label: "kematian pada 2022" },
            { value: `~${data.nationalSnapshot2022.lateStageDiagnosisPercent}%`, label: "pasien terdiagnosis pada stadium lanjut" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-l-2 border-rose pl-4">
              <dt className="mt-1 text-muted">{s.label}</dt>
              <dd className="num text-4xl font-extrabold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>

        <Section title="Proyeksi menuju 2045" intro={data.forecast.note}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/educare2045/gambar-2-forecast.png"
              alt="Grafik forecast kasus baru dan kematian kanker payudara di Indonesia, 1980 sampai 2045"
              className="w-full rounded-lg border border-line bg-surface"
            />
            <figcaption className="mt-2 text-sm text-muted">
              Proyeksi kasus baru dan kematian kanker payudara di Indonesia. {data.forecast.source}.
            </figcaption>
          </figure>

          <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Tahun</th>
                  <th className="px-5 py-3 text-right font-medium">Kasus baru</th>
                  <th className="px-5 py-3 text-right font-medium">Kematian</th>
                </tr>
              </thead>
              <tbody className="num divide-y divide-line">
                {data.forecast.highlights.map((h) => (
                  <tr key={h.year}>
                    <td className="px-5 py-4 font-semibold">{h.year}</td>
                    <td className="px-5 py-4 text-right">
                      <span className="text-lg font-bold">{fmt(h.cases)}</span>
                      <span className="block text-ganas">{growth(h.caseGrowth)}</span>
                      {showRange && <span className="block text-muted">{h.caseRange}</span>}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className="text-lg font-bold">{fmt(h.deaths)}</span>
                      <span className="block text-ganas">{growth(h.deathGrowth)}</span>
                      {showRange && <span className="block text-muted">{h.deathRange}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 text-sm">
            <button
              type="button"
              onClick={() => setShowRange(!showRange)}
              aria-pressed={showRange}
              className="font-medium text-ink underline underline-offset-4 hover:text-rose"
            >
              {showRange ? "Sembunyikan rentang prediksi" : "Tampilkan rentang prediksi (95% CI)"}
            </button>
          </div>
        </Section>

        <Section
          title="Peta prioritas wilayah"
          intro="K-Means clustering atas 34 provinsi berdasarkan rata-rata incidence rate, death rate, dan capaian pemeriksaan SADANIS, dikelompokkan menjadi empat tingkat prioritas."
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/educare2045/gambar-4-peta-prioritas.png"
            alt="Peta persebaran klaster prioritas penanganan kanker payudara di Indonesia"
            className="w-full rounded-lg border border-line bg-surface p-3"
          />
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRIORITIES.map((p) => (
              <div key={p.cluster}>
                <h3 className="flex items-center gap-2 font-semibold">
                  <span className={`h-3.5 w-3.5 shrink-0 rounded-sm border border-ink/15 ${p.swatch}`} aria-hidden="true" />
                  {p.label}
                </h3>
                <p className="mt-0.5 text-sm text-muted">Klaster {p.cluster} pada peta</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {p.items.map((prov) => (
                    <li key={prov}>{prov}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Prioritas wilayah ditentukan dari kombinasi tingkat kejadian, kematian, dan capaian pemeriksaan di tingkat
            provinsi. Ini bukan penilaian risiko individu.
          </p>
        </Section>

        <Section
          title="Kesenjangan layanan"
          intro="Deteksi dini perlu diikuti rujukan dan tindak lanjut yang terstruktur."
        >
          <ol className="divide-y divide-line border-y border-line">
            {data.careGap.map((g, i) => (
              <li key={g.label} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-4 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1fr)]">
                <span className="num font-semibold text-muted">{i + 1}</span>
                <span className="text-muted">{g.label}</span>
                <span className="col-start-2 text-lg font-bold sm:col-start-3 sm:text-right">{g.value}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-muted">Sekitar setengah pasien berhasil memperoleh layanan rumah sakit rujukan.</p>
        </Section>

        <Section
          title="Faktor risiko"
          intro="Faktor risiko tidak berarti seseorang pasti mengalami kanker payudara."
        >
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {data.riskFactors.map((rf) => (
              <div key={rf.title} className="border-l-2 border-line-strong pl-4">
                <dt className="font-semibold">{rf.title}</dt>
                <dd className="mt-1 text-muted">{rf.description}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          title="Target pengendalian nasional"
          intro="RAN Kanker Payudara 2025 sampai 2034 dan WHO Global Breast Cancer Initiative."
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
            {data.nationalTargets.map((t) => (
              <div key={t.title} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{t.title}</dt>
                <dd className="num text-3xl font-extrabold tracking-tight text-rose">{t.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          title="Rekomendasi berbasis data"
          intro="Dari hasil forecasting, pemetaan wilayah prioritas, dan identifikasi faktor risiko."
        >
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {RECOMMENDATIONS.map((r) => (
              <div key={r.title}>
                <h3 className="font-bold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <section className="border-t border-line py-10">
          <details className="group">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="underline-offset-4 group-hover:underline">Catatan sumber data</span>
              <span className="ml-2 text-muted group-open:hidden">(tampilkan)</span>
              <span className="ml-2 hidden text-muted group-open:inline">(sembunyikan)</span>
            </summary>
            <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 text-muted">
              <li>Kondisi nasional 2022: {data.nationalSnapshot2022.source}.</li>
              <li>Proyeksi: {data.forecast.source}.</li>
              <li>Prioritas wilayah: pengolahan incidence rate, death rate, dan capaian SADANIS tingkat provinsi.</li>
              <li>Data ditampilkan dalam bentuk agregat dan tidak memuat data pasien.</li>
            </ul>
          </details>
        </section>
      </main>
      <Footer />
    </>
  );
}
