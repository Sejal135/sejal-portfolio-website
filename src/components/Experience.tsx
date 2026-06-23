const roles = [
  {
    title: "Full Stack Engineer",
    company: "XP League",
    location: "Frisco, TX",
    period: "March 2026 - Present",
    github: "https://github.com/Sejal135/blueslate",
    achievements: [
      "Architected a multi-tenant AI voice GTM platform for solo franchise owners that answers inbound calls 24/7, captures lead data, and books trials autonomously, recovering enrollment leads otherwise lost to missed calls.",
      "Built three synchronized data loops: sub-30s website knowledge ingestion, a real-time inbound voice agent, and automated post-call lead parsing over a multi-tenant Postgres schema enforcing per-tenant data isolation.",
      "Owned full-stack delivery end-to-end, shipping a TypeScript/NextJS frontend on Vercel, a Python FastAPI backend on Render, and a live cloud deployment with zero re-engineering required to onboard new tenant locations.",
      "Integrated Twilio + Retell AI for the real-time voice agent, Firecrawl for franchise-site scraping, and the Claude API for LLM-based transcript parsing and structured lead extraction; backed by Supabase (Postgres + RLS).",
    ],
  },
  {
    title: "Software Engineer",
    company: "Rigaku Analytical Devices",
    location: "Wilmington, MA",
    period: "January 2023 – July 2023",
    achievements: [
      "Engineered low-latency C++/Qt applications for real-time analytical hardware, optimizing memory access patterns and UI rendering to improve responsiveness 35% across Linux and embedded targets.",
      "Re-architected a legacy C++ codebase (10+ years old) into a modern modular system, reducing technical debt and extending product lifecycle.",
    ],
  },
  {
    title: "CoFounder",
    company: "ChargerJi — EV Charging Tech Startup",
    location: "Bangalore, India",
    period: "January 2022 – December 2022",
    achievements: [
      "Spearheaded the SDLC of ChargerJi's MVP (iOS, Android, and web) by collaborating cross-functionally with product and client teams; successfully launched on schedule and under budget.",
      "Containerized and deployed trained models via Docker and Kubernetes for low-latency inference services.",
      "Directed iterative prototyping and QA testing phases that reduced post-launch defects by 30%, stabilized system uptime, and improved user retention in the first quarter.",
      "Created CI/CD pipelines for a repeatable release workflow that enabled zero-downtime scaling to 200 early users.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-t border-white/5 bg-black">
      <div className="max-w-5xl mx-auto">

        {/* Two-line display heading */}
        <h2 className="mb-16 text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl lg:text-8xl">
          <span className="block text-white">2 YEARS OF</span>
          <span className="block text-zinc-700">EXPERIENCE</span>
        </h2>

      {/* Entries */}
      <div className="flex flex-col divide-y divide-white/5">
      {roles.map((r, i) => (
        <div key={i} className="py-12 first:pt-0 last:pb-0">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-2xl font-bold text-white">{r.title}</h3>
          {r.github && (
            <a
              href={r.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${r.company} project on GitHub`}
              className="ml-4 shrink-0 text-base text-zinc-500 hover:text-white transition-colors"
            >
              GitHub →
            </a>
          )}
        </div>
        <p className="mb-6 text-xl text-zinc-500">
        {r.company} &middot; {r.location}
      </p>
      <ul className="mb-6 space-y-3">
        {r.achievements.map((a, j) => (
          <li key={j} className="flex gap-3 text-lg text-[#9CA3AF] leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
            <span>{a}</span>
          </li>
        ))}
      </ul>
      <p className="font-mono text-lg text-zinc-600">{r.period}</p>
    </div>
  ))}
</div>

      </div>
    </section>
  );
}
