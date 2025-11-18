import { brand } from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 sm:text-[13px]">
        <p>© {new Date().getFullYear()} {brand}. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#features" className="hover:text-slate-200">
            Product
          </a>
          <a href="#pricing" className="hover:text-slate-200">
            Pricing
          </a>
          <a href="#faq" className="hover:text-slate-200">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
