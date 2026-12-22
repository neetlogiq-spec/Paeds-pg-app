"use client";

import { useEffect, useState } from "react";
import { imageSrc } from "./CaseImages";
import { useLibrary } from "@/lib/library";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Must match IMAGES in public/sw.js. */
const IMAGE_CACHE = "paedspg-images";

/** Registers the service worker, which keeps the app itself on the device. */
export function Offline() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(`${BASE}/sw.js`).catch(() => {});
  }, []);
  return null;
}

/** Saves every film and tracing for places with no signal. */
export function OfflineControl() {
  const library = useLibrary();
  const urls =
    library.status === "ready"
      ? [...new Set(library.cases.flatMap((c) => c.images.flatMap((i) => (i.src?.startsWith("/") ? [imageSrc(i.src)] : []))))]
      : [];
  const [have, setHave] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const total = urls.length;

  useEffect(() => {
    if (!total || !("caches" in window)) return;
    caches
      .open(IMAGE_CACHE)
      .then(async (c) => setHave((await Promise.all(urls.map((u) => c.match(u)))).filter(Boolean).length))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  async function save() {
    setBusy(true);
    setFailed(false);
    const cache = await caches.open(IMAGE_CACHE);
    let n = 0;
    const queue = [...urls];
    let bad = false;
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let u = queue.shift(); u; u = queue.shift()) {
          try {
            if (!(await cache.match(u))) await cache.add(u);
            setHave(++n);
          } catch {
            bad = true;
          }
        }
      }),
    );
    navigator.storage?.persist?.().catch(() => {});
    setFailed(bad);
    setBusy(false);
  }

  if (have === null) return <p>This browser can&apos;t save images for offline use. The cases you have opened may still work.</p>;
  if (have >= total) return <p role="status">All {total} films and tracings are saved on this device. Everything works offline.</p>;
  return (
    <>
      <p>
        The app and case text save themselves after your first visit. The films and ECGs are about 9 MB more: save them on Wi-Fi
        and everything works on a ward with no signal.
      </p>
      <button type="button" className="quiet" onClick={save} disabled={busy}>
        {busy ? `Saving ${have} of ${total}…` : have ? `Save the other ${total - have} images` : `Save all ${total} images`}
      </button>
      {failed ? <p role="alert">Some images didn&apos;t save. Check your connection and try again.</p> : null}
    </>
  );
}
