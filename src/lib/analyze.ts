export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const IMAGE_KEY = "breastcare_image";
export const RESULT_KEY = "breastcare_result";

export interface ResultItem {
  label: string;
  confidence: number;
}

export interface ResultData {
  results: ResultItem[];
  topResult: ResultItem;
  timestamp: string;
  maskBase64?: string;
  overlayBase64?: string;
  lesionRatio?: number;
}

/** Sends the image to the backend and stores the result where /result reads it. */
export async function analyzeImage(file: File): Promise<ResultData> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/predict`, { method: "POST", body: formData });
  if (!res.ok) throw new Error("Gagal mendapatkan hasil analisis. Periksa koneksi ke server lalu coba lagi.");

  const data = await res.json();
  const results: ResultItem[] = data.all_results;

  const result: ResultData = {
    results,
    topResult: results.reduce((a, b) => (a.confidence > b.confidence ? a : b)),
    timestamp: new Date().toISOString(),
    maskBase64: data.mask_base64,
    overlayBase64: data.overlay_base64,
    lesionRatio: data.lesion_ratio,
  };

  localStorage.setItem(RESULT_KEY, JSON.stringify(result));
  return result;
}

/** Rebuilds a File from the data URL saved by the home page upload. */
export async function fileFromDataUrl(dataUrl: string): Promise<File> {
  const mime = dataUrl.match(/^data:(image\/[\w+.-]+);base64,/)?.[1] ?? "image/png";
  const ext = mime.split("/")[1] || "png";
  const blob = await (await fetch(dataUrl)).blob();
  return new File([blob], `restored-ultrasound.${ext}`, { type: mime });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export type Category = "normal" | "jinak" | "ganas" | "other";

export function categoryOf(label: string): Category {
  const l = label.toLowerCase();
  if (l === "normal") return "normal";
  if (l === "jinak" || l === "benign") return "jinak";
  if (l === "ganas" || l === "malignant") return "ganas";
  return "other";
}

export const categoryStyle: Record<Category, { text: string; bg: string; wash: string; border: string; name: string }> = {
  normal: { text: "text-normal", bg: "bg-normal", wash: "bg-normal-wash", border: "border-normal", name: "Normal" },
  jinak: { text: "text-jinak", bg: "bg-jinak", wash: "bg-jinak-wash", border: "border-jinak", name: "Jinak" },
  ganas: { text: "text-ganas", bg: "bg-ganas", wash: "bg-ganas-wash", border: "border-ganas", name: "Ganas" },
  other: { text: "text-muted", bg: "bg-muted", wash: "bg-paper", border: "border-muted", name: "Lainnya" },
};
