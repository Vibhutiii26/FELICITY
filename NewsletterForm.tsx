import { useState, type FormEvent } from "react";
import { Mail, Check } from "lucide-react";
import { KEYS, load, save } from "@/lib/storage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ idPrefix = "nl", onDone }: { idPrefix?: string; onDone?: () => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    // Preview only: stored on this device. Replace with a newsletter provider / Supabase later.
    const list = load<string[]>(KEYS.newsletterEmails, []);
    if (!list.includes(email.trim())) list.push(email.trim());
    save(KEYS.newsletterEmails, list);
    save(KEYS.subscribed, true);
    setDone(true);
    onDone?.();
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-white/80 p-5 text-left" role="status">
        <p className="flex items-center gap-2 font-medium text-ink">
          <Check size={18} className="text-lav-500" /> Thank you, you're on our preview list.
        </p>
        <p className="mt-1 text-sm text-ink-soft">
          The newsletter service isn't connected yet, so we've only saved your sign-up on this device and no emails will be sent for now.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={`${idPrefix}-email`} className="sr-only">Email address</label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            className="field"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            aria-invalid={!!error}
            aria-describedby={error ? `${idPrefix}-err` : undefined}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          <Mail size={17} /> Subscribe
        </button>
      </div>
      {error && <p id={`${idPrefix}-err`} className="mt-2 text-sm text-[#9b3d62]" role="alert">{error}</p>}
    </form>
  );
}
