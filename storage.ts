/** Safe localStorage helpers (they never throw, e.g. in private browsing). */
export function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: silently continue */
  }
}

export function remove(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}

export const KEYS = {
  reading: "felicity:reading:v1",
  saved: "felicity:saved-readings:v1",
  welcomeSeen: "felicity:welcome-seen",
  newsletterShown: "felicity:newsletter-shown-at",
  newsletterEmails: "felicity:newsletter-preview-signups",
  journalSignups: "felicity:journal-preview-signups",
  daily: "felicity:daily:v1",
  dailyNotes: "felicity:daily-notes:v1",
  subscribed: "felicity:subscribed",
};

export function download(filename: string, content: string | Blob, type = "text/plain;charset=utf-8") {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
