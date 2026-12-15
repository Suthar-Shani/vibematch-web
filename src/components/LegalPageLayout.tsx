import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Mail, Globe } from "lucide-react";
import { CONTACT_WEBSITE, SUPPORT_EMAIL } from "@/lib/site";

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  effectiveDate: string;
  crossLinkHref: string;
  crossLinkLabel: string;
  children: ReactNode;
}

/** Shared page shell for legal documents (/privacy and /terms). */
export function LegalPageLayout({
  badge,
  title,
  effectiveDate,
  crossLinkHref,
  crossLinkLabel,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-[#B81D5B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href={crossLinkHref}
          className="text-sm font-bold text-[#B81D5B] transition-colors hover:underline"
        >
          {crossLinkLabel}
        </Link>
      </div>

      <header className="mt-6 border-b border-pink-100 pb-6">
        <span className="inline-flex items-center rounded-full bg-pink-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B81D5B]">
          {badge}
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm font-semibold text-slate-500">
          Effective Date: {effectiveDate}
        </p>
      </header>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        {children}
      </div>
    </div>
  );
}

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

/** Styled section card for numbered legal policy clauses. */
export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="rounded-2xl border border-pink-100/80 bg-white p-6 shadow-xs">
      <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

interface LegalContactSectionProps {
  title: string;
  intro: string;
}

/** Shared contact details section displaying official website and support email. */
export function LegalContactSection({
  title,
  intro,
}: LegalContactSectionProps) {
  return (
    <LegalSection title={title}>
      <p>{intro}</p>
      <div className="mt-3 space-y-2 rounded-xl border border-pink-100 bg-[#FAF7FC] p-4 text-sm">
        <p className="flex flex-wrap items-center gap-2">
          <Globe className="h-4 w-4 shrink-0 text-[#B81D5B]" />
          <strong className="text-slate-900">Website:</strong>
          <a
            href={CONTACT_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#B81D5B] hover:underline"
          >
            {CONTACT_WEBSITE}
          </a>
        </p>
        <p className="flex flex-wrap items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-[#B81D5B]" />
          <strong className="text-slate-900">Email:</strong>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-semibold text-[#B81D5B] hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </LegalSection>
  );
}
