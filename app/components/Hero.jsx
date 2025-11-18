"use client";

import { motion } from "framer-motion";
import {
  heroHeadline,
  heroSubheadline,
  primaryCta,
  secondaryCta,
  tagline,
  layoutType,
} from "../content";
import Image from "next/image";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function Hero({ heroImage }) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-slate-950 pb-20 pt-14 sm:pb-24 sm:pt-18">
      <HeroCanvas />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-14">
        <motion.div
          className="max-w-xl space-y-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-sm backdrop-blur sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {tagline}
          </p>
          <div className="space-y-4">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-indigo-300 via-purple-200 to-pink-300 bg-clip-text text-transparent">
                {heroHeadline}
              </span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {heroSubheadline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-slate-100 sm:text-sm"
            >
              {primaryCta}
            </a>
            <a
              href="#sections"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-slate-100 backdrop-blur transition hover:border-white/30 hover:bg-white/5 sm:text-sm"
            >
              {secondaryCta}
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative w-full max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-indigo-500/30 backdrop-blur">
            {heroImage ? (
              <Image
                src={heroImage}
                alt="AI hero"
                width={900}
                height={700}
                className="h-64 w-full object-cover sm:h-80"
              />
            ) : (
              <div className="h-64 w-full bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-pink-500/30 sm:h-80" />
            )}
            <div className="space-y-2 border-t border-white/10 bg-slate-950/70 px-4 py-3 text-[11px] text-slate-200 sm:px-5 sm:py-4 sm:text-xs">
              <p className="font-medium text-indigo-100">
                Live {layoutType === "ecommerce" ? "store insights" : "experiment workspace"}
              </p>
              <p className="text-[10px] text-slate-400 sm:text-[11px]">
                Real-time metrics for your {layoutType === "ecommerce" ? "conversion funnel and AOV." : "AI features, prompts, and experiments."}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
