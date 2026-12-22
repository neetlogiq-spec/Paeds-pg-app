"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ecgGain, ECG_PAGE_MM, mmToMs, qtc, rateFromRR } from "@/lib/ecg";
import type { CaseImage } from "@/lib/types";
import { imageSrc } from "./CaseImages";

type Kind = "xray" | "ecg";
type View = { s: number; x: number; y: number };
type Tool = "none" | "time" | "volts";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Full-screen reading room. Pinch, wheel or buttons to zoom and drag to pan.
 * X-rays get brightness, contrast and invert. ECGs get calipers, which are
 * true to scale because every tracing is drawn 250 mm wide at 25 mm/s.
 */
export function ImageViewer({ image, kind, onClose }: { image: CaseImage; kind: Kind; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [natural, setNatural] = useState({ w: 0, h: 0 });
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const [invert, setInvert] = useState(false);
  const [bright, setBright] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [tool, setTool] = useState<Tool>("none");
  const [march, setMarch] = useState(false);
  const [marks, setMarks] = useState<[number, number]>([0, 0]); // mm from the left or top of the page
  const [rr, setRr] = useState<number | null>(null);

  useEffect(() => {
    dialog.current?.showModal();
    const el = stage.current!;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fit = natural.w && box.w ? Math.min(box.w / natural.w, box.h / natural.h) : 0;
  const w = natural.w * fit;
  const h = natural.h * fit;

  const settle = useCallback(
    (v: View): View => {
      const s = clamp(v.s, 1, 12);
      const hold = (pos: number, size: number, room: number) => (size <= room ? (room - size) / 2 : clamp(pos, room - size, 0));
      return { s, x: hold(v.x, w * s, box.w), y: hold(v.y, h * s, box.h) };
    },
    [w, h, box.w, box.h],
  );

  // On a phone an ECG page is short and wide, so start zoomed in on the first leads.
  const home = useCallback(() => {
    if (fit) setView(settle({ s: kind === "ecg" ? clamp((box.h * 0.72) / h, 1, 3.2) : 1, x: 0, y: 0 }));
  }, [fit, settle, kind, box.h, h]);
  useEffect(home, [home]);

  const zoomAt = useCallback(
    (factor: number, cx: number, cy: number) =>
      setView((v) => {
        const s = clamp(v.s * factor, 1, 12);
        const k = s / v.s;
        return settle({ s, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k });
      }),
    [settle],
  );
  const zoom = (f: number) => zoomAt(f, box.w / 2, box.h / 2);

  useEffect(() => {
    const el = stage.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // One finger pans, two pinch.
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  function move(e: React.PointerEvent) {
    const was = fingers.current.get(e.pointerId);
    if (!was) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...fingers.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
    fingers.current.set(e.pointerId, now);
    if (!other) {
      setView((v) => settle({ ...v, x: v.x + now.x - was.x, y: v.y + now.y - was.y }));
      return;
    }
    const r = stage.current!.getBoundingClientRect();
    const before = Math.hypot(was.x - other.x, was.y - other.y);
    const after = Math.hypot(now.x - other.x, now.y - other.y);
    if (before > 0) zoomAt(after / before, (now.x + other.x) / 2 - r.left, (now.y + other.y) / 2 - r.top);
  }
  const lift = (e: React.PointerEvent) => fingers.current.delete(e.pointerId);

  // ---------------------------------------------------------- calipers
  const pxPerMm = (w * view.s) / ECG_PAGE_MM;
  const gain = ecgGain(image.caption);
  const vertical = tool === "volts";
  const origin = vertical ? view.y : view.x;
  const room = vertical ? box.h : box.w;
  const at = (mm: number) => origin + mm * pxPerMm;
  const limit = vertical ? (ECG_PAGE_MM * h) / (w || 1) : ECG_PAGE_MM;

  function choose(t: Tool) {
    if (t === tool) return setTool("none");
    setTool(t);
    setMarch(false);
    const o = t === "volts" ? view.y : view.x;
    const size = t === "volts" ? box.h : box.w;
    const mid = (size / 2 - o) / pxPerMm;
    const half = Math.min(size / 8 / pxPerMm, t === "volts" ? 10 : 20);
    setMarks([mid - half, mid + half]);
  }
  function drag(i: 0 | 1, e: React.PointerEvent) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = stage.current!.getBoundingClientRect();
    const px = vertical ? e.clientY - r.top : e.clientX - r.left;
    place(i, (px - origin) / pxPerMm);
  }
  const place = (i: 0 | 1, mm: number) =>
    setMarks((m) => (i === 0 ? [clamp(mm, 0, limit), m[1]] : [m[0], clamp(mm, 0, limit)]));
  function nudge(i: 0 | 1, e: React.KeyboardEvent) {
    const dir = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    place(i, marks[i] + dir * (e.shiftKey ? 1 : 0.25));
  }

  const mm = Math.abs(marks[1] - marks[0]);
  const ms = Math.round(mmToMs(mm));
  const seconds = (x: number) => (x / 1000).toFixed(2);
  let big = "";
  let small = "";
  if (tool === "time") {
    big = `${seconds(ms)} s`;
    small = `${mm.toFixed(1)} small squares${ms >= 150 ? ` · ${rateFromRR(ms)} per minute if this is R–R` : ""}`;
    if (rr && ms >= rr) small = `R–R kept at ${seconds(rr)} s. Now measure the QT`;
    if (rr && ms > 0 && ms < rr) small = `${mm.toFixed(1)} small squares · if this is the QT, QTc ${seconds(qtc(ms, rr))} s (R–R ${seconds(rr)} s)`;
  } else if (tool === "volts") {
    big = `${(mm / gain).toFixed(1)} mV`;
    small = `${mm.toFixed(1)} mm at ${gain} mm/mV`;
  }
  const ghosts: number[] = [];
  if (march && tool === "time" && mm * pxPerMm > 9) {
    const lo = Math.min(...marks);
    for (let k = -80; k <= 80; k++) {
      const x = lo + k * mm;
      if (k !== 0 && k !== 1 && x >= 0 && x <= limit && at(x) >= 0 && at(x) <= room) ghosts.push(x);
    }
  }

  return (
    <dialog ref={dialog} className="viewer" onClose={onClose} aria-label={kind === "ecg" ? "ECG viewer" : "X-ray viewer"}>
      <div className="v-bar top">
        <p>{image.caption}</p>
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </div>
      <div
        ref={stage}
        className="stage"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest(".grip")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }}
        onPointerMove={move}
        onPointerUp={lift}
        onPointerCancel={lift}
        onDoubleClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          if (view.s > 1.05 * (kind === "ecg" ? 1.6 : 1)) home();
          else zoomAt(2.5, e.clientX - r.left, e.clientY - r.top);
        }}
      >
        <img
          src={imageSrc(image.src!)}
          alt={image.alt}
          draggable={false}
          ref={(el) => {
            // A cached image can finish before React attaches onLoad.
            if (el?.complete && el.naturalWidth && !natural.w) setNatural({ w: el.naturalWidth, h: el.naturalHeight });
          }}
          onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
          style={{
            width: w || undefined,
            height: h || undefined,
            visibility: fit ? undefined : "hidden",
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
            filter: kind === "xray" ? `brightness(${bright}%) contrast(${contrast}%)${invert ? " invert(1)" : ""}` : undefined,
          }}
        />
        {tool !== "none" && fit ? (
          <>
            {ghosts.map((g) => (
              <i key={g} className="cal ghost v" style={{ left: at(g) }} />
            ))}
            {marks.map((m, i) => (
              <i key={i} className={`cal ${vertical ? "h" : "v"}`} style={vertical ? { top: at(m) } : { left: at(m) }} />
            ))}
            {([0, 1] as const).map((i) => (
              <div
                key={i}
                className={`grip ${vertical ? "y" : ""}`}
                style={vertical ? { top: at(marks[i]), left: box.w - 40 - i * 52 } : { left: at(marks[i]), top: box.h - 40 - i * 52 }}
                role="slider"
                tabIndex={0}
                aria-label={`Caliper ${i + 1}`}
                aria-orientation={vertical ? "vertical" : "horizontal"}
                aria-valuemin={0}
                aria-valuemax={Math.round(limit)}
                aria-valuenow={Math.round(marks[i])}
                aria-valuetext={big}
                onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
                onPointerMove={(e) => drag(i, e)}
                onKeyDown={(e) => nudge(i, e)}
              />
            ))}
            <div className="readout" aria-live="polite">
              {big}
              <small>{small}</small>
            </div>
          </>
        ) : null}
      </div>
      <div className="v-bar bottom">
        <button type="button" aria-label="Zoom out" onClick={() => zoom(1 / 1.5)}>
          −
        </button>
        <button type="button" aria-label="Zoom in" onClick={() => zoom(1.5)}>
          +
        </button>
        {kind === "ecg" ? (
          <>
            <button type="button" aria-pressed={tool === "time"} onClick={() => choose("time")}>
              Measure time
            </button>
            <button type="button" aria-pressed={tool === "volts"} onClick={() => choose("volts")}>
              Voltage
            </button>
            {tool === "time" ? (
              <>
                <button type="button" aria-pressed={march} onClick={() => setMarch(!march)}>
                  March out
                </button>
                <button type="button" aria-pressed={rr !== null} onClick={() => setRr(rr === null ? ms : null)}>
                  {rr === null ? "Keep as R–R for QTc" : "Clear R–R"}
                </button>
              </>
            ) : null}
          </>
        ) : (
          <>
            <button type="button" aria-pressed={invert} onClick={() => setInvert(!invert)}>
              Invert
            </button>
            <label className="slider">
              Brightness
              <input type="range" min={40} max={220} value={bright} onChange={(e) => setBright(+e.target.value)} />
            </label>
            <label className="slider">
              Contrast
              <input type="range" min={50} max={300} value={contrast} onChange={(e) => setContrast(+e.target.value)} />
            </label>
          </>
        )}
        <button
          type="button"
          onClick={() => {
            home();
            setInvert(false);
            setBright(100);
            setContrast(100);
          }}
        >
          Reset
        </button>
      </div>
    </dialog>
  );
}
