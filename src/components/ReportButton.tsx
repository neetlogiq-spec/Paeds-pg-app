"use client";

import { useState } from "react";

type State =
  | { kind: "closed" }
  | { kind: "open" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

export function ReportButton({ caseSlug, caseTitle }: { caseSlug: string; caseTitle: string }) {
  const [state, setState] = useState<State>({ kind: "closed" });
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: people never see this field

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (message.trim().length < 3) {
      setState({ kind: "error", message: "Please write a few words about the problem." });
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caseSlug, message, website }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setState({ kind: "error", message: body.error ?? "The report didn't go through. Please try again." });
        return;
      }
      setMessage("");
      setState({ kind: "sent" });
    } catch {
      setState({ kind: "error", message: "No connection. Please try again when you're back online." });
    }
  }

  if (state.kind === "closed") {
    return (
      <button type="button" className="secondary" onClick={() => setState({ kind: "open" })}>
        Report a problem with this case
      </button>
    );
  }

  if (state.kind === "sent") {
    return (
      <p role="status">
        Thank you. Your report was sent without your name.{" "}
        <button type="button" className="secondary" onClick={() => setState({ kind: "open" })}>
          Send another
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={send} aria-label={`Report a problem with ${caseTitle}`}>
      <label htmlFor="report-message">What looks wrong or unclear?</label>
      <textarea
        id="report-message"
        rows={4}
        maxLength={2000}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="For example: the answer to question 3 uses a different threshold from our unit protocol."
      />
      <div className="hp" aria-hidden="true">
        <label htmlFor="report-website">Leave this empty</label>
        <input
          id="report-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <p className="small muted">Reports are anonymous: the app doesn&apos;t ask for or store your name.</p>
      {state.kind === "error" ? (
        <p role="alert" className="small" style={{ color: "var(--warn-text)" }}>
          {state.message}
        </p>
      ) : null}
      <div className="row">
        <button type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send report"}
        </button>
        <button type="button" className="secondary" onClick={() => setState({ kind: "closed" })}>
          Cancel
        </button>
      </div>
    </form>
  );
}
