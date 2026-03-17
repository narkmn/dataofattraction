"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="fixed top-0 z-50 w-full bg-[#0B1220]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* LOGO / NAME */}
        <Link
          href="/"
          className="text-sm font-medium uppercase tracking-[0.25em] text-teal-300"
        >
          Data of Attraction
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-10 text-sm text-gray-300">
          <Link href="/about" className="hover:text-teal-300 transition">
            About
          </Link>
          <Link href="/projects" className="hover:text-teal-300 transition">
            Work
          </Link>
          <Link href="/visualizations" className="hover:text-teal-300 transition">
            Data
          </Link>
          <Link href="/tools" className="hover:text-teal-300 transition">
            AI Tools
          </Link>
          <Link href="/blog" className="hover:text-teal-300 transition">
            Writing
          </Link>
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="rounded-full border border-teal-400 px-5 py-2 text-xs uppercase tracking-widest text-teal-300 hover:bg-teal-400 hover:text-[#0B1220] transition"
        >
          Connect
        </Link>

        {/* AUTH BUTTON */}
        {session ? (
          <button
            onClick={() => signOut()}
            className="rounded-full border border-teal-400 px-5 py-2 text-xs uppercase tracking-widest text-teal-300 hover:bg-teal-400 hover:text-[#0B1220] transition"
          >
            Logout
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-full border border-teal-400 px-5 py-2 text-xs uppercase tracking-widest text-teal-300 hover:bg-teal-400 hover:text-[#0B1220] transition"
          >
            Login
          </Link>
        )}
      </div>
    </motion.nav>
  );
}
