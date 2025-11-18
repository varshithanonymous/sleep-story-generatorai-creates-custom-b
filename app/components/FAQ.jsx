import { faq } from "../content";

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-white/5 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-center text-xl font-semibold sm:text-2xl">Answers, before you even ask.</h2>
        <div className="mt-8 space-y-4">
          {faq.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-200 shadow-sm shadow-slate-950/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-slate-50">
                <span>{item.q}</span>
                <span className="text-xs text-slate-400 group-open:hidden">+</span>
                <span className="hidden text-xs text-slate-400 group-open:inline">−</span>
              </summary>
              <p className="mt-2 text-xs text-slate-300 sm:text-sm">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
