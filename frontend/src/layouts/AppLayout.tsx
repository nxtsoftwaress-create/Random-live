import { Link, Outlet } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Background } from "../components/Background";
import { Logo } from "../components/LogoMark";
import { ToastHost } from "../components/ui/Toast";

export function AppLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm text-slate-400 md:flex">
          <Link to="/how-it-works" className="transition-colors hover:text-white">
            How it works
          </Link>
          <Link to="/guides" className="transition-colors hover:text-white">
            Guides
          </Link>
          <Link to="/safety" className="transition-colors hover:text-white">
            Safety
          </Link>
          <Link to="/about" className="transition-colors hover:text-white">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          18+ · Report in every call
        </div>
      </header>
      <main className="relative z-10 flex flex-1 flex-col">
        <Outlet />
      </main>
      <footer className="relative z-10 px-6 py-6 text-center text-xs text-slate-600 sm:px-10">
        <nav aria-label="Footer" className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-slate-500">
          <Link to="/" className="transition-colors hover:text-slate-300">
            Home
          </Link>
          <Link to="/how-it-works" className="transition-colors hover:text-slate-300">
            How it works
          </Link>
          <Link to="/guides" className="transition-colors hover:text-slate-300">
            Guides
          </Link>
          <Link to="/safety" className="transition-colors hover:text-slate-300">
            Safety &amp; community rules
          </Link>
          <Link to="/about" className="transition-colors hover:text-slate-300">
            About
          </Link>
          <Link to="/privacy" className="transition-colors hover:text-slate-300">
            Privacy
          </Link>
          <Link to="/terms" className="transition-colors hover:text-slate-300">
            Terms
          </Link>
          <Link to="/contact" className="transition-colors hover:text-slate-300">
            Contact
          </Link>
        </nav>
        <p>Peer-to-peer by design — your video connects directly, never through our servers.</p>
      </footer>
      <ToastHost />
    </div>
  );
}
