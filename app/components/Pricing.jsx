import { pricingTitle, pricingBenefits } from "../content";

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-white/5 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold sm:text-2xl">{pricingTitle}</h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Start free, scale when your experiments turn into products.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6 shadow-lg shadow-slate-950/70 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-300">
              Starter workspace
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-semibold text-white sm:text-4xl">$0</span>
              <span className="text-xs text-slate-400 sm:text-sm">/ month</span>
            </div>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">
              Ideal for individuals and small teams.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-200 sm:text-sm">
              {pricingBenefits.map((b, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-indigo-500/40 bg-gradient-to-br from-indigo-600/20 via-slate-950 to-purple-700/30 p-6 shadow-xl shadow-indigo-700/40 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-100">
              Scale & enterprise
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-semibold text-white sm:text-4xl">Custom</span>
            </div>
            <p className="mt-2 text-xs text-indigo-50/90 sm:text-sm">
              Bring your governance, security and observability requirements – plug into your stack.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-indigo-50 sm:text-sm">
              <li>• SSO, SAML and advanced roles</li>
              <li>• Data residency and VPC options</li>
              <li>• Dedicated success & SLAs</li>
            </ul>
            <div className="mt-6">
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-indigo-500/40 transition hover:-translate-y-0.5 hover:bg-slate-100 sm:text-sm"
              >
                Talk to sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
