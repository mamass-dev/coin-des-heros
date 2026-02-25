"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { reviews } from "@/lib/reviews-data";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % reviews.length);
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Ce que disent nos clients"
          subtitle="4.9/5 sur Google avec plus de 200 avis. La passion, ça se partage."
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-surface border border-border rounded-2xl p-8 md:p-10"
              >
                <Quote size={32} className="text-accent/30 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(reviews[current].rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-yellow fill-yellow"
                    />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-text leading-relaxed mb-6 italic">
                  &ldquo;{reviews[current].text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-text">
                      {reviews[current].author}
                    </p>
                    <p className="text-sm text-text-secondary">
                      Avis {reviews[current].source}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={prev}
                      className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-text hover:border-accent transition-all cursor-pointer"
                      aria-label="Avis précédent"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={next}
                      className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-text hover:border-accent transition-all cursor-pointer"
                      aria-label="Avis suivant"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    i === current
                      ? "bg-accent w-6"
                      : "bg-border hover:bg-text-secondary"
                  }`}
                  aria-label={`Voir avis ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
