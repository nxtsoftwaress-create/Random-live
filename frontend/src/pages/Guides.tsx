import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES, LEGAL_PAGES } from "../content/articles";

export default function Guides() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <div className="glass-strong p-7 sm:p-9">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <BookOpen className="h-4 w-4" />
          Guides
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-white">
          Getting more out of random chat
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Practical writing on staying safe, avoiding scams, making friends, keeping a
          conversation going, practising a language with strangers, and fixing camera or
          microphone problems. Everything here is written for one-to-one random chat, not
          generic social media advice.
        </p>

        <ul className="mt-8 space-y-4">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                to={`/${guide.slug}`}
                className="glass group block p-5 transition-colors hover:border-white/20"
              >
                <h2 className="font-display text-lg font-semibold text-white">{guide.heading}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{guide.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-brand-light">
                  Read the guide
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-white/10 pt-6">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
            The site
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <li>
              <Link to="/how-it-works" className="transition-colors hover:text-white">
                How Random Live works
              </Link>
            </li>
            <li>
              <Link to="/safety" className="transition-colors hover:text-white">
                Safety &amp; community rules
              </Link>
            </li>
            {LEGAL_PAGES.map((page) => (
              <li key={page.slug}>
                <Link to={`/${page.slug}`} className="transition-colors hover:text-white">
                  {page.heading}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
