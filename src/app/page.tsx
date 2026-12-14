"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScanPanel from "@/components/ScanPanel";
import { IMAGE_KEY, readFileAsDataUrl } from "@/lib/analyze";
import { educare2045Data as data } from "@/data/educare2045";

const fmt = (n: number) => n.toLocaleString("id-ID");

const STEPS = [
  {
    title: "Unggah citra USG",
    desc: "Pilih citra USG payudara dari perangkat Anda. Citra dikirim ke model untuk dianalisis.",
  },
  {
    title: "Model membaca citra",
    desc: "Model deep learning mengklasifikasi citra dan menandai area yang menjadi perhatian.",
  },
  {
    title: "Tinjau bersama tenaga kesehatan",
    desc: "Anda menerima kategori, tingkat keyakinan model, dan rekomendasi tindak lanjut.",
  },
];

const SERVICES = [
  {
    href: "/screening",
    title: "Screening Center",
    audience: "Untuk tenaga kesehatan",
    desc: "Analisis citra USG pasien dengan segmentasi lesi, klasifikasi Normal, Jinak, atau Ganas, dan confidence score.",
  },
  {
    href: "/patient",
    title: "Patient Track",
    audience: "Untuk pasien",
    desc: "Riwayat pemeriksaan, rekomendasi tindak lanjut, dan jadwal kontrol, terintegrasi SATUSEHAT.",
  },
  {
    href: "/educare",
    title: "EduCare",
    audience: "Untuk masyarakat dan pembuat kebijakan",
    desc: "Faktor risiko, tren kasus nasional hingga 2045, dan peta wilayah prioritas penanganan.",
  },
];

export default function Home() {
  const router = useRouter();

  const handleFile = async (file: File) => {
    localStorage.setItem(IMAGE_KEY, await readFileAsDataUrl(file));
    router.push("/detect");
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-20">
          <div className="min-w-0">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight [overflow-wrap:break-word] sm:text-5xl lg:text-[3.5rem]">
              Skrining awal kanker payudara dari citra USG
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Unggah satu citra dan dapatkan kategori Normal, Jinak, atau Ganas, beserta area yang perlu ditinjau
              dokter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/detect"
                className="rounded-md bg-rose px-6 py-3 font-semibold text-white transition-colors hover:bg-rose-deep"
              >
                Mulai deteksi
              </Link>
              <Link
                href="/screening"
                className="rounded-md border border-line-strong px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
              >
                Untuk tenaga kesehatan
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
              <div>
                <dt className="text-sm text-muted">Kategori hasil</dt>
                <dd className="num mt-1 text-xl font-bold whitespace-nowrap sm:text-2xl">3</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Waktu proses</dt>
                <dd className="num mt-1 text-xl font-bold whitespace-nowrap sm:text-2xl">&lt; 1 menit</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Akurasi model</dt>
                <dd className="num mt-1 text-xl font-bold whitespace-nowrap sm:text-2xl">85%</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0">
            <ScanPanel image={null} onFile={handleFile} />
            <p className="mt-3 text-sm text-muted">
              Hasil bersifat indikatif dan bukan diagnosis medis resmi.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="cara-kerja" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Cara kerja</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-5">
                  <span className="num text-sm font-semibold text-rose">Langkah {i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why early detection */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Mengapa deteksi dini</h2>
              <p className="mt-6 text-2xl leading-snug font-semibold sm:text-3xl">
                Sekitar <span className="num font-extrabold">{data.nationalSnapshot2022.lateStageDiagnosisPercent}%</span>{" "}
                pasien kanker payudara di Indonesia baru terdiagnosis pada stadium lanjut.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-6">
              <div className="flex flex-col-reverse border-l-2 border-line-strong pl-4">
                <dt className="mt-1 text-sm text-muted">kasus baru pada 2022</dt>
                <dd className="num text-2xl font-bold">{fmt(data.nationalSnapshot2022.newCases)}</dd>
              </div>
              <div className="flex flex-col-reverse border-l-2 border-line-strong pl-4">
                <dt className="mt-1 text-sm text-muted">kematian pada 2022</dt>
                <dd className="num text-2xl font-bold">{fmt(data.nationalSnapshot2022.deaths)}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-8 text-sm text-muted">
            Sumber: {data.nationalSnapshot2022.source}.{" "}
            <Link href="/educare" className="font-medium text-ink underline underline-offset-4 hover:text-rose">
              Lihat data lengkap di EduCare
            </Link>
          </p>
        </section>

        {/* Services */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Layanan BERSERI</h2>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
                  >
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-rose">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted">{s.audience}</p>
                    </div>
                    <p className="leading-relaxed text-muted">{s.desc}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
