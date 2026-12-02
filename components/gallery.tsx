"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Dialog } from "./dialog";
import { Photo, pictures, type Pic } from "./editorial";
const groups: Record<string, Pic[]> = {
  "Nuestro espacio": ["patio", "terrace"],
  Sabores: ["garden", "burger", "salad", "pizza"],
  "Detrás de ROMA": ["craft", "dough"],
  "Identidad ROMA": ["package", "boxes", "fish"],
};
const all: Pic[] = [
  "patio",
  "garden",
  "craft",
  "burger",
  "terrace",
  "package",
  "dough",
  "salad",
  "fish",
  "pizza",
  "boxes",
];
export function Gallery() {
  const [filter, set] = useState("Todos"),
    [index, open] = useState<number | null>(null);
  const list = groups[filter] ?? all;
  useEffect(() => {
    if (index === null) return;
    function key(e: KeyboardEvent) {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        open(
          (i) =>
            ((i ?? 0) + (e.key === "ArrowRight" ? 1 : -1) + list.length) %
            list.length,
        );
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index, list]);
  return (
    <>
      <div className="chips filters">
        {["Todos", ...Object.keys(groups)].map((g) => (
          <button key={g} aria-pressed={filter === g} onClick={() => set(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {list.map((id, i) => (
          <button
            className="gallery-photo"
            key={id}
            aria-label={"Ampliar: " + pictures[id][1]}
            onClick={() => open(i)}
          >
            <Photo id={id} priority={i === 0} />
            <span>
              <Maximize2 size={18} />
            </span>
          </button>
        ))}
      </div>
      {index !== null && (
        <Dialog
          kind="lightbox"
          label="Galería de ROMA"
          close={() => open(null)}
        >
          <div className="enlarged">
            <Photo id={list[index]} />
          </div>
          <div className="spread">
            <button
              className="icon"
              aria-label="Imagen anterior"
              onClick={() => open((index + list.length - 1) % list.length)}
            >
              <ChevronLeft />
            </button>
            <p aria-live="polite">
              {index + 1} / {list.length} · {pictures[list[index]][1]}
            </p>
            <button
              className="icon"
              aria-label="Imagen siguiente"
              onClick={() => open((index + 1) % list.length)}
            >
              <ChevronRight />
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
