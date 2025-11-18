import { primaryCta, secondaryCta } from "../content";

export default function CTA() {
  return (
    <section
      id="cta"
      className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          Ready to ship your next release?
        </h2>
        <p className="mt-3 text-sm text-indigo-50/90 sm:text-base">
          Spin up a workspace, connect your stack and start running experiments in minutes.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#top"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold text-indigo-50 shadow-lg shadow-slate-900/60 transition hover:-translate-y-0.5 hover:bg-slate-900 sm:text-sm"
          >
            {primaryCta}
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-2.5 text-xs font-medium text-indigo-50 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20 sm:text-sm"
          >
            {secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
