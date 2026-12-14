"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import ScanPanel from "@/components/ScanPanel";
import { IMAGE_KEY, analyzeImage, fileFromDataUrl, readFileAsDataUrl } from "@/lib/analyze";

interface WorkbenchProps {
  /** Pick up an image saved by the home page upload. */
  restore?: boolean;
  aside: ReactNode;
  actionLabel: string;
}

/** Upload screen + side panel + analyse button, shared by /detect and /screening. */
export default function Workbench({ restore = false, aside, actionLabel }: WorkbenchProps) {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!restore) return;
    const saved = localStorage.getItem(IMAGE_KEY);
    if (!saved) return;
    fileFromDataUrl(saved)
      .then((f) => {
        setImage(saved);
        setFile(f);
      })
      .catch(() => {});
  }, [restore]);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    const dataUrl = await readFileAsDataUrl(f);
    setImage(dataUrl);
    localStorage.setItem(IMAGE_KEY, dataUrl);
  };

  const clear = () => {
    setImage(null);
    setFile(null);
    setError(null);
    localStorage.removeItem(IMAGE_KEY);
  };

  const run = async () => {
    if (!file) return;
    setAnalyzing(true);
    setError(null);
    try {
      await analyzeImage(file);
      router.push("/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analisis gagal. Coba lagi.");
      setAnalyzing(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="min-w-0">
        <ScanPanel image={image} onFile={handleFile} onClear={clear} analyzing={analyzing} />
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        {aside}

        <div>
          <button
            type="button"
            onClick={run}
            disabled={!file || analyzing}
            className="w-full rounded-md bg-rose px-6 py-3.5 font-semibold text-white transition-colors hover:bg-rose-deep disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-muted"
          >
            {analyzing ? "Menganalisis citra..." : actionLabel}
          </button>
          <p className="mt-3 text-sm text-muted" aria-live="polite">
            {analyzing
              ? "Model sedang membaca citra. Biasanya selesai dalam kurang dari satu menit."
              : !file
                ? "Unggah citra USG terlebih dahulu."
                : "Hasil bersifat indikatif dan bukan diagnosis medis resmi."}
          </p>
          {error && (
            <p role="alert" className="mt-4 rounded-md border border-ganas/30 bg-ganas-wash px-4 py-3 text-sm text-ganas">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
