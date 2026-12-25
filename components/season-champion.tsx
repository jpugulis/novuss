"use client";

import { motion } from "framer-motion";
import { Crown, Flame, Medal, Trophy } from "lucide-react";
import Image from "next/image";
import { isSeasonFinished, seasons } from "@/lib/tournament-data";
import { cn } from "@/lib/utils";

// Čempiona bilde katrai sezonai; bez ieraksta kartīte rādās bez bildes.
const CHAMPION_PHOTOS: Record<number, { src: string; alt: string }> = {
  2026: {
    src: "/images/2026-dzintis_uzvar_ari_pirmdiena.jpeg",
    alt: "2026. gada sezonas čempions Dzinča pie turnīra tablo",
  },
};

const PODIUM_COLORS = ["text-yellow-400", "text-gray-300", "text-orange-400"];

export function SeasonChampion() {
  const season = seasons[0];
  if (!season || !isSeasonFinished(season) || season.players.length === 0) return null;

  const [champion] = season.players;
  const wins = (season.months ?? []).filter((month) =>
    month.results.some((result) => result.name === champion.name && result.position === 1)
  ).length;
  const mostPoints = [...season.players].sort((a, b) => b.punktiKopa - a.punktiKopa)[0];
  const mostStoses = [...season.players].sort((a, b) => b.stoses - a.stoses)[0];
  const lastMonth = season.months?.[season.months.length - 1];
  const lastWinner = lastMonth?.results.find((result) => result.position === 1);
  const photo = CHAMPION_PHOTOS[season.year];

  const stats = [
    { label: "TOP8 punkti", value: champion.top8 },
    { label: "Uzvaras", value: wins },
    { label: "Štoses", value: champion.stoses },
  ];

  return (
    <section id="champion" className="pt-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto overflow-hidden rounded-2xl border border-yellow-400/40 bg-card"
      >
        <div className={cn("grid", photo && "md:grid-cols-[2fr_3fr]")}>
          {photo && (
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 410px, (min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="p-6 md:p-8 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 mb-4">
                <Crown className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium text-yellow-400">
                  {season.year}. gada sezonas čempions
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-foreground">{champion.name}</h2>
            </div>

            <dl className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse rounded-xl bg-secondary/50 p-3 text-center">
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="text-2xl md:text-3xl font-bold text-yellow-400">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Sezonas kopvērtējums</h3>
              <ol className="space-y-2">
                {season.players.slice(0, 3).map((player, index) => (
                  <li key={player.name} className="flex items-center gap-3">
                    {index === 0 ? (
                      <Trophy className={cn("w-5 h-5", PODIUM_COLORS[index])} aria-hidden />
                    ) : (
                      <Medal className={cn("w-5 h-5", PODIUM_COLORS[index])} aria-hidden />
                    )}
                    <span className="font-semibold text-foreground">
                      {index + 1}. {player.name}
                    </span>
                    <span className={cn("ml-auto font-bold", PODIUM_COLORS[index])}>{player.top8}</span>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="space-y-1 border-t border-border pt-4 text-sm text-muted-foreground">
              {lastMonth && lastWinner && (
                <li>
                  {lastMonth.month} - uzvar <strong className="text-foreground">{lastWinner.name}</strong>
                </li>
              )}
              <li>
                Visvairāk punktu kopā:{" "}
                <strong className="text-foreground">
                  {mostPoints.name} ({mostPoints.punktiKopa})
                </strong>
              </li>
              <li className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-orange-400" aria-hidden />
                Štošu karalis:{" "}
                <strong className="text-foreground">
                  {mostStoses.name} ({mostStoses.stoses})
                </strong>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
