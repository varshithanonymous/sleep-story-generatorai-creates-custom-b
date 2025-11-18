import { stats } from "../content";

export default function Metrics() {
  return (
    <section
      className="border-b border-white/5 bg-gradient-to-r from-indigo-600/20 via-purple-600/15 to-pink-600/20 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Numbers that stay ahead of the curve.</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-200/90 sm:text-base">
              Every metric is tuned to help you ship better experiences, faster.
            </p>
          </div>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-4 text-center shadow-md shadow-slate-950/70 backdrop-blur"
            >
              <dt className="text-[11px] text-slate-300 sm:text-xs">#{idx + 1}</dt>
              <dd className="mt-2 text-sm font-semibold text-indigo-100 sm:text-base">{stat}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
