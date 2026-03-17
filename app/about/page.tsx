"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0B1220] text-gray-100">
      {/* HERO */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="max-w-4xl text-4xl md:text-6xl font-playfair tracking-tight leading-tight"
        >
          I’m <span className="text-teal-300">Nyamkhuu Enkhbat</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-4 text-sm uppercase tracking-[0.3em] text-gray-400"
        >
          Also known as Nick
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 max-w-2xl text-lg text-gray-300"
        >
          A data scientist and web developer exploring how intelligence —
          artificial, analytical, and spiritual — shapes reality.
        </motion.p>
      </section>

      {/* STORY */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-3xl space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-semibold text-teal-300">
              My Perspective
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              I see data not just as numbers, but as patterns of intention,
              behavior, and cause-effect relationships. Every dataset tells a
              story — not only about systems, but about people and decisions
              behind them.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-2xl font-semibold text-teal-300">
              What I Build
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              I design and develop intelligent web systems — from data-driven
              dashboards to AI-powered tools — with a focus on clarity,
              scalability, and meaning. My work blends modern engineering with
              thoughtful design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold text-teal-300">
              Why “Data of Attraction”
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              I believe data is attractive — not just visually, but spiritually.
              What we measure, analyze, and focus on tends to grow. This
              portfolio is an exploration of how intention, awareness, and
              technology can align to create meaningful outcomes.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
