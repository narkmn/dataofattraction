"use client";

import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B1220] text-gray-100">
      {/* HERO */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="max-w-4xl text-4xl md:text-6xl font-playfair tracking-tight leading-tight"
        >
          Designing Reality
          <br />
          <span className="text-teal-300">Through Data & Intention.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-xs uppercase tracking-[0.3em] text-gray-400"
        >
          Artificial Intelligence • Data Science • Spiritual Intelligence
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-6 max-w-2xl text-lg text-gray-300"
        >
          I build systems that align logic, technology, and conscious intention —
          turning insight into impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-12 flex gap-6"
        >
          <button className="rounded-full bg-teal-400 px-7 py-3 text-sm font-medium text-[#0B1220] hover:bg-teal-300 transition">
            Explore Work
          </button>
          <button className="rounded-full border border-gray-500 px-7 py-3 text-sm hover:border-teal-300 transition">
            Connect
          </button>
        </motion.div>
      </section>

      {/* CORE PILLARS */}
      <section className="px-6 pb-32">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-3 text-center">
          <div>
            <h3 className="text-xl font-semibold text-teal-300">
              Artificial Intelligence
            </h3>
            <p className="mt-4 text-gray-400">
              Building adaptive systems that learn, evolve, and amplify human
              potential.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-teal-300">
              Data Science
            </h3>
            <p className="mt-4 text-gray-400">
              Transforming complexity into insight through analysis, modeling,
              and visualization.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-teal-300">
              Spiritual Intelligence
            </h3>
            <p className="mt-4 text-gray-400">
              Awareness, intention, and clarity — the unseen architecture behind
              every meaningful system.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
