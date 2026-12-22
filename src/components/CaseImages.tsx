"use client";

import { useState } from "react";
import type { CaseImage } from "@/lib/types";
import { ImageViewer } from "./ImageViewer";

// Images live under /public, so they need the GitHub Pages base path.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function imageSrc(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${BASE}${src}`;
}

/** The films or tracings of a case, each with its source, licence and credit. */
export function CaseImages({ images, kind }: { images: CaseImage[]; kind: "xray" | "ecg" }) {
  const [open, setOpen] = useState<CaseImage | null>(null);
  if (!images.length) return null;
  return (
    <>
      {images.map((img) => (
        <figure key={img.source_url + (img.src ?? "")} className={`film ${kind}`}>
          {img.src ? (
            <button type="button" onClick={() => setOpen(img)}>
              {/* A plain img: the site is a static export with no image server. */}
              <img src={imageSrc(img.src)} alt={img.alt} />
              <span className="open">{kind === "ecg" ? "Zoom and measure" : "Zoom and adjust"}</span>
            </button>
          ) : (
            <p className="banner">
              <a href={img.source_url} target="_blank" rel="noopener">
                Open the image on {img.source_label}
              </a>{" "}
              (opens the source site)
            </p>
          )}
          <figcaption>
            {img.caption}{" "}
            <span className="muted">
              <a href={img.source_url} target="_blank" rel="noopener">
                {img.source_label}
              </a>
              , {img.licence}. {img.credit}
            </span>
          </figcaption>
        </figure>
      ))}
      {open ? <ImageViewer image={open} kind={kind} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
