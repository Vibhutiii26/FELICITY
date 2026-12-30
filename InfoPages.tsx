import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FloatingStars, Moon } from "@/components/ui/Decor";
import { useSeo } from "@/lib/seo";

function Shell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div className="page-bg relative overflow-hidden pb-10">
      <FloatingStars density={5} />
      <div className="relative mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
        <p className="eyebrow mb-3 text-center">{eyebrow}</p>
        <h1 className="text-center text-[2.4rem] sm:text-6xl">{title}</h1>
        <div className="card-surface mt-10 space-y-6 p-6 leading-relaxed text-ink-soft sm:p-10 [&_h2]:text-2xl [&_h2]:text-ink sm:[&_h2]:text-3xl [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  useSeo("Contact FELICITY", "How to get in touch with FELICITY. Our contact channels are being set up.", "contact");
  return (
    <Shell eyebrow="Say hello" title="Contact">
      <p>
        We'd love to hear from you. Our contact channels (email and social profiles) are still being set up, so there isn't a way to send us a message through this site just yet.
      </p>
      <p>
        In the meantime, you can <Link to="/about" className="font-medium text-lav-500 underline underline-offset-4">learn more about FELICITY</Link>, or{" "}
        <Link to="/learn" className="font-medium text-lav-500 underline underline-offset-4">start with the tarot basics</Link>. When contact details are ready, they will appear here.
      </p>
    </Shell>
  );
}

export function PrivacyPage() {
  useSeo("Privacy Policy | FELICITY", "How FELICITY handles your data. In this preview, readings, notes and sign-ups are stored only in your own browser.", "privacy");
  return (
    <Shell eyebrow="Your privacy" title="Privacy Policy">
      <p className="rounded-2xl bg-lav-100/70 p-4 text-sm">
        <strong className="text-ink">Preview notice:</strong> this is a plain-language summary of how the current preview works. A complete policy will be published before accounts, email delivery or payments are switched on.
      </p>
      <h2>What stays on your device</h2>
      <ul>
        <li>Your current reading, saved readings, daily card status and daily notes are stored in your browser's local storage.</li>
        <li>If you use the journal or newsletter forms, the details you enter are saved in your browser only. In this preview they are not sent to a server or an email service.</li>
        <li>You can clear all of this at any time by clearing your browser's site data.</li>
      </ul>
      <h2>What we don't do (yet)</h2>
      <ul>
        <li>There are no accounts, payments or analytics connected to this preview.</li>
        <li>We don't sell your data.</li>
      </ul>
      <h2>Third-party fonts</h2>
      <p>This site loads its typefaces from Google Fonts, which means your browser requests them from Google's servers.</p>
      <h2>Future changes</h2>
      <p>When we connect sign-in, email and payments, this page will be updated to explain what is collected, why, and how you can control it.</p>
    </Shell>
  );
}

export function TermsPage() {
  useSeo("Terms & Conditions | FELICITY", "The terms for using FELICITY: tarot readings are for entertainment and personal reflection.", "terms");
  return (
    <Shell eyebrow="The small print" title="Terms & Conditions">
      <p className="rounded-2xl bg-lav-100/70 p-4 text-sm">
        <strong className="text-ink">Preview notice:</strong> these terms describe the current preview and will be expanded before paid features launch.
      </p>
      <h2>Entertainment and reflection</h2>
      <p>
        Tarot readings on FELICITY are intended for entertainment and personal reflection. They are not predictions, and they are not a substitute for professional medical, legal, financial or mental-health advice. Your choices and actions shape your journey.
      </p>
      <h2>Using the site</h2>
      <ul>
        <li>Please use FELICITY kindly and lawfully.</li>
        <li>Card illustrations, text and design on this site are original to FELICITY and may not be copied for commercial use without permission.</li>
        <li>Features marked as "preview" or "coming soon" (accounts, Premium, email delivery) are not yet available.</li>
      </ul>
      <h2>No guarantees</h2>
      <p>We work to keep the site running smoothly, but it is provided as is, and we can't guarantee uninterrupted availability.</p>
      <div className="flex items-center gap-3 pt-2 text-sm"><Moon size={22} /> Thank you for taking a quiet moment with us.</div>
    </Shell>
  );
}

export function NotFoundPage() {
  useSeo("Page not found | FELICITY", "This page could not be found.", "");
  return (
    <div className="page-bg relative overflow-hidden px-4 py-24 text-center">
      <FloatingStars density={6} />
      <div className="relative">
        <Moon className="mx-auto mb-4" size={56} />
        <h1 className="text-5xl sm:text-6xl">This page has drifted away.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">Let's guide you back to somewhere familiar.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/reading" className="btn btn-ghost">Start a Reading</Link>
        </div>
      </div>
    </div>
  );
}
