"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";

export function NextTournament() {
  return (
    <section className="py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-2xl border border-border bg-card p-6 md:p-8"
      >
        <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-4">
          <CalendarDays className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Nākamais turnīrs</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">2027. gada sezonas atklāšana</h2>
        <p className="text-sm text-muted-foreground mt-2">Datums tiks paziņots drīzumā.</p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground mt-3">
          <MapPin className="w-4 h-4 text-primary" />
          Vieta: Kur parasti
        </p>
      </motion.div>
    </section>
  );
}
