import { useRef, useState, type FormEvent } from "react";

export function InterestSignup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "saved" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const fields = new FormData(event.currentTarget);
    setState("sending");
    try {
      const response = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fields.get("email"), website: fields.get("website") }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) throw new Error();
      setState("saved");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <button className="hero-interest" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        I’m interested
      </button>
      <dialog ref={dialog} className="interest-dialog" aria-labelledby="interest-title">
        <button className="interest-close" type="button" aria-label="Close"
          onClick={() => dialog.current?.close()}>
          ×
        </button>
        <h2 id="interest-title">Stay in the loop</h2>
        {state !== "saved" && (
          <form onSubmit={submit}>
            <label htmlFor="interest-email">Email address</label>
            <input id="interest-email" name="email" type="email" autoComplete="email"
              maxLength={254} required autoFocus readOnly={state === "sending"} />
            <div className="interest-trap" aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button className="interest-submit" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Submitting…" : "Submit"}
            </button>
          </form>
        )}
        <div role="status">
          {state === "saved" && <p>Thanks! Your email was saved.</p>}
          {state === "error" && <p>We couldn’t save your email. Please try again.</p>}
        </div>
      </dialog>
    </>
  );
}
