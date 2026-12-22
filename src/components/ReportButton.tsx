"use client";

import { useId, useState } from "react";
import { sendReport } from "@/lib/data";
import { validateReport } from "@/lib/report";

type State = { kind: "open" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function ReportButton({ caseId, questions }: { caseId: string | null; questions: number }) {
  const id = useId();
  const [state, setState] = useState<State>({ kind: "open" });
  const [about, setAbout] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: people never see this field

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const checked = validateReport(message, website, about);
    if (!checked.ok) {
      setState({ kind: "error", message: checked.error });
      return;
    }
    if (checked.spam) {
      setState({ kind: "sent" });
      return;
    }
    setState({ kind: "sending" });
    try {
      await sendReport(caseId, checked.message);
      setMessage("");
      setState({ kind: "sent" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "The report didn't go through. Please try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <p role="status">
        Thank you. Your report was sent without your name.{" "}
        <button type="button" className="link" onClick={() => setState({ kind: "open" })}>
          Send another
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={send} style={{ display: "grid", gap: 12 }}>
      <div>
        <label htmlFor={`${id}a`}>What is it about?</label>
        <select id={`${id}a`} value={about} onChange={(e) => setAbout(e.target.value)}>
          <option value="">The case as a whole</option>
          <option value="Story or results">The story, values or image</option>
          {Array.from({ length: questions }, (_, i) => (
            <option key={i} value={`Question ${i + 1}`}>
              Question {i + 1}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}m`}>What looks wrong?</label>
        <textarea
          id={`${id}m`}
          rows={3}
          maxLength={1900}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="For example: this uses a different threshold from our unit protocol."
        />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}w`}>Leave this empty</label>
        <input id={`${id}w`} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {state.kind === "error" ? (
        <p role="alert" className="verdict no" style={{ margin: 0 }}>
          {state.message}
        </p>
      ) : null}
      <div className="row">
        <button type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send report"}
        </button>
        <span className="small muted">Anonymous. Your name isn&apos;t asked for or stored.</span>
      </div>
    </form>
  );
}
