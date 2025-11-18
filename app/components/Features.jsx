import { features } from "../content";

export default function Features() {
  return (
    <section id="features" className="border-b border-white/5 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">
              Designed for fast-moving teams.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Bring product, design, growth and engineering into a single shared workspace.
            </p>
          </div>
          <p className="text-xs text-slate-400 sm:text-sm">
            No more scattered docs, screenshots or dashboards.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" id="sections">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-white/5 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/80 p-4 shadow-sm shadow-slate-900/60 transition hover:-translate-y-1 hover:border-indigo-400/60 hover:shadow-indigo-500/30"
            >
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-xs text-indigo-200">
                #{idx + 1}
              </div>
              <p className="text-xs font-medium text-slate-50 sm:text-sm">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
