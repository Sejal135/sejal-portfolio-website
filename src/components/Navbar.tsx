"use client";
import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0A0A]/90 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-6">

        {/* ── Left zone: avatar + name ── */}
        <a href="#" className="flex items-center gap-3 shrink-0">
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg">
          </span>
          <span className="text-xl font-semibold text-white">Sejal Agarwal</span>
        </a>

        {/* ── Center zone: nav links (desktop) ── */}
        <div className="hidden items-center justify-center gap-2 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-4 py-2 text-lg text-zinc-400 transition-all hover:bg-sky-950/40 hover:text-sky-300 hover:ring-1 hover:ring-sky-500/400 hover:shadow-[0_0_15px_rgba(56,189,248,0.15)]"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* ── Right zone: Email + Resume + hamburger ── */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Email — ghost/outlined */}
          <a
            href="mailto:sejalagarwal135@gmail.com"
            className="hidden rounded-lg border border-white/15 px-4 py-1.5 text-lg text-zinc-300 transition-colors hover:border-white/30 hover:text-white sm:inline-flex items-center"
          >
            Email
          </a>

          {/* Resume — filled/prominent */}
          <a
            href="/SejalAgarwalResume.pdf"
            download="SejalAgarwalResume.pdf"
            className="rounded-lg bg-white px-4 py-1.5 text-lg font-medium text-black transition-colors hover:bg-zinc-200"
          >
            Resume
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="inline-flex items-center text-xl text-zinc-400 hover:text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      {open && (
        <div className="border-t border-white/5 bg-[#0A0A0A] md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block px-6 py-3 text-sm text-zinc-400 transition-colors hover:text-white"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 border-t border-white/5 px-6 py-4">
            <a
              href="mailto:sejalagarwal135@gmail.com"
              className="rounded-lg border border-white/15 px-4 py-1.5 text-sm text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
            >
              Email
            </a>
            <a
              href="/SejalAgarwalResume.pdf"
              download="SejalAgarwalResume.pdf"
              className="rounded-lg bg-white px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
