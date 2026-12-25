"use client";

import { motion } from "framer-motion";
import { MessageSquare, Quote, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { isSeasonFinished, seasons } from "@/lib/tournament-data";

export function CommentarySection() {
  const [expandedYear, setExpandedYear] = useState<number | null>(seasons[0]?.year ?? 2025);

  return (
    <section id="commentary" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-4">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Sezonas analīze</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-foreground">APSKATNIEKA</span>
            <br />
            <span className="text-primary">KOMENTĀRS</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-3">
            Katram mēnesim ir komentārs. Jaunākais augšā, bildes - galerijā.
          </p>
        </motion.div>

        <div className="space-y-4">
          {seasons.map((season, index) => (
            <motion.div
              key={season.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              <button
                onClick={() => {
                  setExpandedYear(expandedYear === season.year ? null : season.year);
                }}
                className="w-full p-5 flex items-center justify-between hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-bold text-primary">{season.year}</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-lg text-foreground">{season.year}. gada sezona</h3>
                    <p className="text-sm text-muted-foreground">
                      {!isSeasonFinished(season)
                        ? "Sezona turpinās"
                        : season.players.length > 0
                        ? `Čempions: ${season.players[0].name} (${season.players[0].top8} TOP8 punkti)`
                        : "Čempions: nav datu"}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform duration-300",
                    expandedYear === season.year && "rotate-180"
                  )}
                />
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  expandedYear === season.year ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="min-h-0 overflow-hidden">
                <div className="p-5 pt-0 border-t border-border">
                  {season.monthlyComments && season.monthlyComments.length > 0 ? (
                    <div className="space-y-4 mt-4">
                      {isSeasonFinished(season) && (
                        <div className="relative rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-6">
                          <Quote className="absolute top-4 left-4 w-8 h-8 text-yellow-400/20" />
                          <div className="relative z-10 pl-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-400 mb-3">
                              Sezonas kopsavilkums
                            </p>
                            <p className="text-foreground whitespace-pre-line leading-relaxed">
                              {season.comment}
                            </p>
                          </div>
                        </div>
                      )}
                      {[...season.monthlyComments].reverse().map((entry) => (
                        <div key={`${season.year}-${entry.month}`} className="relative bg-secondary/50 rounded-xl p-6">
                          <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />
                          <div className="relative z-10 pl-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                              {entry.month}
                            </p>
                            <p className="text-foreground whitespace-pre-line leading-relaxed">
                              {entry.comment}
                            </p>
                          </div>
                          <Quote className="absolute bottom-4 right-4 w-8 h-8 text-primary/20 rotate-180" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="relative bg-secondary/50 rounded-xl p-6 mt-4">
                      <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />
                      <div className="relative z-10 pl-8">
                        <p className="text-foreground whitespace-pre-line leading-relaxed">
                          {season.comment}
                        </p>
                      </div>
                      <Quote className="absolute bottom-4 right-4 w-8 h-8 text-primary/20 rotate-180" />
                    </div>
                  )}
                </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
