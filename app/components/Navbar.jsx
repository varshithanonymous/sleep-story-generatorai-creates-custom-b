import { brand } from "../content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/40" />
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            {brand}
          </span>
        </div>
        <nav className="hidden items-center gap-6 text-xs text-slate-300 sm:flex sm:text-sm">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#sections" className="hover:text-white">Overview</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>
        <a
          href="#cta"
          className="hidden rounded-full bg-white px-4 py-1.5 text-xs font-medium text-slate-950 shadow-sm hover:bg-slate-100 sm:inline-block sm:text-sm"
        >
          Launch workspace
        </a>
      </div>
    </header>
  );
}
