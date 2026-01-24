export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#0B1220] px-6 py-16 text-gray-400">
      <div className="mx-auto max-w-5xl text-center">
        {/* BRAND */}
        <p className="text-sm uppercase tracking-[0.3em] text-teal-300">
          Data of Attraction
        </p>

        {/* SLOGAN */}
        <p className="mt-4 text-lg text-gray-300">
          Designing Reality Through Data & Intention.
        </p>

        {/* LINKS */}
        <div className="mt-10 flex justify-center gap-8 text-sm">
          <a
            href="https://github.com/narkmn"
            target="_blank"
            className="hover:text-teal-300 transition"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/nyamkhuu-enkhbat/"
            target="_blank"
            className="hover:text-teal-300 transition"
          >
            LinkedIn
          </a>
          <a
            href="/blog"
            className="hover:text-teal-300 transition"
          >
            Writing
          </a>
          <a
            href="/contact"
            className="hover:text-teal-300 transition"
          >
            Contact
          </a>
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px w-full bg-gray-800" />

        {/* COPYRIGHT */}
        <p className="text-xs tracking-widest">
          © {new Date().getFullYear()} • Built with clarity and intention
        </p>
      </div>
    </footer>
  );
}
