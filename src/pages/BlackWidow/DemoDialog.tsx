import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import s from './blackwidow.module.css';

const CONTACT_EMAIL = 'contact@centaurops.com';

/**
 * mailto: query parts must be percent-encoded (RFC 6068). URLSearchParams
 * would encode spaces as "+", which mail clients show literally.
 */
function mailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * The "Request a demo" dialog. Any element with `data-demo` on the page opens
 * it (event delegation, so the server-rendered buttons need no client code of
 * their own). Submitting opens the visitor's mail app with the enquiry
 * prefilled and addressed to CentaurOps — nothing is sent or stored by the page.
 */
export default function DemoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest<HTMLElement>("[data-demo]");
      if (!trigger || !dialog.current) return;
      opener.current = trigger;
      setStatus("");
      dialog.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Work email: ${get("email")}`,
      `Organization: ${get("organization")}`,
      `Area of interest: ${get("interest")}`,
      "",
      get("details"),
    ]
      .join("\n")
      .trim();
    window.location.href = mailto(
      `BlackWidow demo request — ${get("organization")}`,
      body,
    );
    setStatus("Your email app should open with the enquiry ready to send.");
  };

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-labelledby="demo-title"
      onClose={() => opener.current?.focus()}
    >
      <div className={s.dialogTop}>
        <h2 id="demo-title">Request a demo</h2>
        <button
          type="button"
          className={s.close}
          aria-label="Close dialog"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
      </div>
      <p className={s.fine}>
        Submitting opens your email app with this enquiry addressed to our team.
        Nothing is sent until you press send.
      </p>
      <form onSubmit={onSubmit}>
        <label className={s.field}>
          Full name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className={s.field}>
          Work email
          <input name="email" type="email" autoComplete="email" required maxLength={180} />
        </label>
        <label className={s.field}>
          Organization
          <input name="organization" autoComplete="organization" required maxLength={150} />
        </label>
        <label className={s.field}>
          Area of interest
          <select name="interest">
            <option>Enterprise red teaming</option>
            <option>AI / LLM security testing</option>
            <option>Consultancy partnership</option>
            <option>Deployment options</option>
          </select>
        </label>
        <label className={s.field}>
          Additional details (optional)
          <textarea
            name="details"
            rows={3}
            maxLength={1500}
            placeholder="Please do not include credentials or sensitive target details."
          />
        </label>
        <button className={`${s.btn} ${s.primary}`} type="submit">
          Send enquiry
        </button>
        <p className={s.status} role="status">
          {status}
        </p>
      </form>
    </dialog>
  );
}
