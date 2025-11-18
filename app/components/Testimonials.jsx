"use client";

import { useEffect, useState } from "react";
import { testimonials } from "../content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  if (!testimonials.length) return null;

  return (
    <section className="border-b border-white/5 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-xl font-semibold sm:text-2xl">Teams shipping with this stack.</h2>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Product, data and growth teams across the world rely on this kind of workflow to iterate.
        </p>

        <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6 shadow-xl shadow-slate-950/70 sm:p-8">
          <figure className="relative z-10">
            <blockquote className="text-sm text-slate-100 sm:text-lg">
              “{testimonials[index]}”
            </blockquote>
            <figcaption className="mt-4 text-xs text-slate-400 sm:text-sm">
              Head of Product at a fast-growing team
            </figcaption>
          </figure>

          {testimonials.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 w-5 rounded-full transition ${
                    i === index ? "bg-indigo-400" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
