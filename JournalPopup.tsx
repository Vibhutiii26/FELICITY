import { useState, type FormEvent } from "react";
import { BookHeart, Download, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Sparkle } from "@/components/ui/Decor";
import { KEYS, download, load, save } from "@/lib/storage";
import { useApp } from "@/state/app";

const COUNTRIES: [string, string][] = [
  ["United States", "+1"], ["Canada", "+1"], ["United Kingdom", "+44"], ["Ireland", "+353"], ["Australia", "+61"],
  ["New Zealand", "+64"], ["India", "+91"], ["Pakistan", "+92"], ["Bangladesh", "+880"], ["Sri Lanka", "+94"],
  ["United Arab Emirates", "+971"], ["Saudi Arabia", "+966"], ["Singapore", "+65"], ["Malaysia", "+60"],
  ["Philippines", "+63"], ["Indonesia", "+62"], ["Japan", "+81"], ["South Korea", "+82"], ["China", "+86"],
  ["Germany", "+49"], ["France", "+33"], ["Spain", "+34"], ["Italy", "+39"], ["Netherlands", "+31"],
  ["Sweden", "+46"], ["Brazil", "+55"], ["Mexico", "+52"], ["South Africa", "+27"], ["Nigeria", "+234"], ["Kenya", "+254"],
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function JournalPopup() {
  const { modal, closeModal } = useApp();
  const open = modal === "journal";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("+1");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);

  const close = () => {
    closeModal();
    window.setTimeout(() => {
      setDone(false);
      setErrors({});
    }, 300);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    if (phone.trim() && !/^\d{6,14}$/.test(phone.replace(/[\s()-]/g, ""))) next.phone = "Please enter 6 to 14 digits, or leave this blank.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    // Preview only: stored on this device. Swap this for a Supabase insert + email service later.
    const list = load<unknown[]>(KEYS.journalSignups, []);
    list.push({ name: name.trim(), email: email.trim(), phone: phone.trim() ? `${country} ${phone.trim()}` : null, marketingConsent: consent, at: new Date().toISOString() });
    save(KEYS.journalSignups, list);
    window.setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 500);
  };

  const getPdf = async () => {
    setPdfBusy(true);
    try {
      const { buildJournalPdf } = await import("@/lib/journalPdf");
      download("the-little-tarot-journal.pdf", buildJournalPdf(name.trim()));
    } finally {
      setPdfBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={close} title={done ? `Thank you, ${name.trim().split(" ")[0]}.` : "Your little tarot journal awaits."} maxWidth="max-w-xl">
      <div className="pointer-events-none absolute -right-3 -top-3 hidden sm:block" aria-hidden="true">
        <Sparkle size={34} />
      </div>
      {!done ? (
        <form onSubmit={submit} noValidate className="mt-3 space-y-4">
          <p className="text-ink-soft">Get your free collection of tarot journal pages and begin documenting your reflections.</p>
          <div>
            <label htmlFor="j-name" className="mb-1.5 block text-sm font-medium">Name <span className="text-gold-deep">(required)</span></label>
            <input id="j-name" data-autofocus className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "j-name-err" : undefined} />
            {errors.name && <p id="j-name-err" className="mt-1 text-sm text-[#9b3d62]" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="j-email" className="mb-1.5 block text-sm font-medium">Email address <span className="text-gold-deep">(required)</span></label>
            <input id="j-email" type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "j-email-err" : undefined} />
            {errors.email && <p id="j-email-err" className="mt-1 text-sm text-[#9b3d62]" role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="j-phone" className="mb-1.5 block text-sm font-medium">Phone number <span className="text-ink-soft">(optional)</span></label>
            <div className="flex gap-2">
              <label htmlFor="j-country" className="sr-only">Country code</label>
              <select id="j-country" className="field !w-[8.5rem] shrink-0 !px-2" value={country} onChange={(e) => setCountry(e.target.value)}>
                {COUNTRIES.map(([n, c]) => (
                  <option key={n} value={c}>{n} ({c})</option>
                ))}
              </select>
              <input id="j-phone" type="tel" inputMode="tel" className="field min-w-0" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel-national" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "j-phone-err" : undefined} />
            </div>
            {errors.phone && <p id="j-phone-err" className="mt-1 text-sm text-[#9b3d62]" role="alert">{errors.phone}</p>}
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#8D7A9E]" />
            <span>(Optional) I would like to receive tarot tips, reflection prompts and updates from FELICITY. I can unsubscribe at any time.</span>
          </label>
          <button type="submit" className="btn btn-primary w-full" disabled={busy}>
            {busy ? <Loader2 size={18} className="animate-spin" /> : <BookHeart size={18} />} Send Me My Journal
          </button>
          <p className="text-xs text-ink-soft">
            Preview note: email delivery is not connected yet. After you submit, you can download the journal PDF straight away.
          </p>
        </form>
      ) : (
        <div className="mt-4 space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lav-100 text-lav-500">
            <BookHeart size={30} />
          </div>
          <p className="text-ink-soft">
            Your journal is ready. Email delivery is not connected yet, so nothing has been sent to your inbox. You can download
            <em> The Little Tarot Journal</em> (PDF) right here.
          </p>
          <button type="button" onClick={getPdf} className="btn btn-gold w-full" disabled={pdfBusy}>
            {pdfBusy ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />} Download the PDF
          </button>
          <button type="button" onClick={close} className="btn btn-ghost w-full">Close</button>
        </div>
      )}
    </Modal>
  );
}
