import type { CaseImage } from "@/lib/types";

// Images live under /public, so they need the GitHub Pages base path.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function imageSrc(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${BASE}${src}`;
}

export function CaseImages({ images }: { images: CaseImage[] }) {
  if (!images.length) return null;
  return (
    <>
      {images.map((img) => (
        <figure key={img.source_url + (img.src ?? "")} className="case-image">
          {img.src ? (
            <a href={imageSrc(img.src)} target="_blank" rel="noopener">
              {/* A plain img: the site is a static export with no image server. */}
              <img src={imageSrc(img.src)} alt={img.alt} loading="lazy" />
            </a>
          ) : (
            <p className="banner">
              <a href={img.source_url} target="_blank" rel="noopener">
                Open the image on {img.source_label}
              </a>{" "}
              (opens the source site)
            </p>
          )}
          <figcaption className="small">
            {img.caption}{" "}
            <span className="muted">
              Image:{" "}
              <a href={img.source_url} target="_blank" rel="noopener">
                {img.source_label}
              </a>
              , {img.licence}.{img.src ? " Tap the image to open it full size." : ""}
            </span>
            {img.credit ? <span className="muted case-image-credit">{img.credit}</span> : null}
          </figcaption>
        </figure>
      ))}
    </>
  );
}
