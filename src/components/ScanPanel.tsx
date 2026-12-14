"use client";

import { useId, useRef, useState } from "react";

/*
  The ultrasound "screen": a dark panel holding a sector-shaped field of view,
  the shape a linear/convex probe draws. Empty, it is the drop target. With an
  image, it shows the image whole, and sweeps a scan line while analysing.
*/

// Sector geometry in a 400 x 300 viewBox: virtual apex at (200,-40), +-35deg.
const APEX = { x: 200, y: -40 };
const SIN = 0.5736;
const COS = 0.8192;
const at = (r: number, side: 1 | -1) => ({ x: APEX.x + side * SIN * r, y: APEX.y + COS * r });

const SECTOR_PATH = (() => {
  const tl = at(60, -1);
  const tr = at(60, 1);
  const br = at(330, 1);
  const bl = at(330, -1);
  return `M${tl.x} ${tl.y} A60 60 0 0 0 ${tr.x} ${tr.y} L${br.x} ${br.y} A330 330 0 0 1 ${bl.x} ${bl.y} Z`;
})();

const DEPTH_TICKS = Array.from({ length: 10 }, (_, i) => 60 + i * 30);

function SectorOutline({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 420 300" className="h-full w-full" aria-hidden="true">
      <path
        d={SECTOR_PATH}
        className={`transition-colors duration-200 ${active ? "fill-screen-line/40" : "fill-screen-2"}`}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray={active ? "0" : "4 5"}
      />
      {DEPTH_TICKS.map((r, i) => {
        const p = at(r, 1);
        const long = i % 2 === 0;
        return (
          <g key={r}>
            <line x1={p.x + 6} y1={p.y} x2={p.x + (long ? 16 : 11)} y2={p.y} stroke="currentColor" strokeWidth={1} />
            {long && (
              <text x={p.x + 20} y={p.y + 3.5} fontSize={10} fill="currentColor">
                {i / 2 + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

interface ScanPanelProps {
  image: string | null;
  onFile: (file: File) => void;
  onClear?: () => void;
  analyzing?: boolean;
  /** Text on the empty screen. */
  prompt?: string;
}

export default function ScanPanel({
  image,
  onFile,
  onClear,
  analyzing = false,
  prompt = "Seret citra USG ke sini",
}: ScanPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const [dragging, setDragging] = useState(false);

  const take = (file?: File | null) => {
    if (file && file.type.startsWith("image/")) onFile(file);
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl bg-screen text-screen-text"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        take(e.dataTransfer.files[0]);
      }}
    >
      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          take(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div className="flex items-center justify-between border-b border-screen-line px-4 py-2.5 text-xs">
        <span>{image ? (analyzing ? "Menganalisis citra" : "Citra siap dianalisis") : "Belum ada citra"}</span>
        {image && onClear && !analyzing && (
          <button
            type="button"
            onClick={onClear}
            className="rounded px-2 py-1 text-screen-text hover:bg-screen-2 hover:text-white"
          >
            Ganti citra
          </button>
        )}
      </div>

      {!image ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group relative block aspect-[4/3] w-full text-screen-line hover:text-screen-text focus-visible:text-screen-text"
        >
          <span className="absolute inset-x-6 top-2 bottom-6">
            <SectorOutline active={dragging} />
          </span>
          <span className="absolute inset-x-0 top-[38%] flex flex-col items-center gap-2 px-6 text-center">
            <span className="text-base font-semibold text-white">
              {dragging ? "Lepaskan untuk memuat citra" : prompt}
            </span>
            <span className="text-sm text-screen-text">
              atau <span className="underline decoration-screen-line underline-offset-4 group-hover:decoration-screen-text">pilih file</span> dari perangkat
            </span>
            <span className="mt-1 text-xs text-screen-text/70">JPG atau PNG, maksimal 10 MB</span>
          </span>
        </button>
      ) : (
        <div className="relative aspect-[4/3] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="Citra USG yang diunggah" className="h-full w-full object-contain" />
          {analyzing && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div className="scan-sweep h-1/3 w-full border-b-2 border-rose bg-linear-to-b from-transparent to-rose/25" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
