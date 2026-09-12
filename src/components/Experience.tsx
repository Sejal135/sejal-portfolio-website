const roles = [
  {
    title: "Full Stack Engineer",
    company: "XP League",
    location: "Frisco, TX",
    period: "March 2026 - Present",
    github: "https://github.com/Sejal135/Blueslate",
    achievements: [
      "Built a multi-tenant AI voice agent platform for solo franchise owners that autonomously answers inbound calls 24/7, captures structured lead data, and books trial sessions recovering enrollment leads previously lost to missed calls.",
      "Engineered a post-call processing pipeline using Groq Whisper for transcription and Groq LLM for field extraction, converting raw call recordings into schema conformant lead records written to Postgres and replacing manual note-taking with automated structured capture.",
      "Integrated Twilio telephony with Retell AI for real-time conversational voice inference and Firecrawl for sub-30s website knowledge ingestion, grounding each agent in tenant-specific content with zero re-engineering to onboard new locations.",
      "Owned the end-to-end delivery across the stack - TypeScript/NextJS frontend on Vercel, Python/FastAPI backend on Render, and a multi-tenant Supabase Postgres schema with RLS enforcing per-tenant data isolation.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Rigaku Analytical Devices",
    location: "Wilmington, MA",
    period: "January 2023 – July 2023",
    achievements: [
      "Built multiple C++/Qt UI screens for handheld Raman analyzers and integrated them with the instrument backend to expose scan control and results to operators.",
      "Optimized low-latency C++/Qt applications for real-time analytical hardware, restructuring memory access patterns and UI rendering to cut UI freeze duration during scans and file loads on Linux.",
      "Reverse-engineered an undocumented 10 year old C++ codebase and refactored deep inheritance hierarchies into modular components with defined interfaces, isolating instrument control from UI logic",
    ],
  },
  {
    title: "CoFounder",
    company: "ChargerJi — EV Charging Tech Startup",
    location: "Bangalore, India",
    period: "January 2022 – December 2022",
    achievements: [
      "Spearheaded the SDLC of ChargerJi’s MVP (iOS, Android, and web) by collaborating cross-functionally with product and client teams to translate requirement; successfully launched the product on schedule and under budget.",
      "Containerized model inference services with Docker and deployed them on Kubernetes.",
      "Directed iterative prototyping and QA testing phases that reduced post-launch defects by 30%, stabilized system uptime, and improved user retention in the first quarter.",
      "Created CI/CD pipelines automating build and deployment for a repeatable release workflow through product's first 200 users.",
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
