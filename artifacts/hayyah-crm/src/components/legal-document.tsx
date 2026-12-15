import type { ReactNode } from "react";
import { Link } from "wouter";

const serif = "Georgia, 'Times New Roman', serif";

type LegalDocumentProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

/**
 * Shared shell for public legal pages (privacy / terms).
 * Accessible without login so App Store / Play Console can link them.
 */
export function LegalDocument({ title, updated, children }: LegalDocumentProps) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-slate-900 antialiased"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-sans, Inter, sans-serif)" }}
    >
      <header className="sticky top-0 z-50 border-b border-slate-100/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/welcome" className="inline-flex items-center" aria-label="Hayyah home">
            <img src={`${base}/hayyah-logo.png`} alt="Hayyah" className="h-8 w-auto sm:h-9" />
          </Link>
          <nav className="flex items-center gap-4 text-sm text-slate-600">
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-900">
              Terms
            </Link>
            <Link href="/welcome" className="font-semibold text-slate-800 hover:text-slate-950">
              Home
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Legal</p>
        <h1
          className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          style={{ fontFamily: serif }}
        >
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>

        <div className="prose-legal mt-10 space-y-8 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-slate-900 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_p]:mt-3">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-200/80 py-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Hayyah. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-slate-800">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-slate-800">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
