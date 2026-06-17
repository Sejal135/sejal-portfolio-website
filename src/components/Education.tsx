import { GraduationCap } from "lucide-react";

type EducationEntry = {
  dateRange: string;
  degree: string;
  school: string;
  location: string;
  coursework: string[];
};

const entries: EducationEntry[] = [
  {
    dateRange: "January 2024 — December 2025",
    degree: "Master of Science in Computer Science",
    school: "University of Massachusetts Amherst",
    location: "Amherst, MA",
    coursework: [
      "ML", "Neural Network", "Distributed & OS", "Algorithms",
      "NLP", "Data Visualization", "Deep Learning", "AI", "SWE",
    ],
  },
  {
    dateRange: "September 2018 — May 2022",
    degree: "Bachelor of Science in Mathematics",
    school: "University of Massachusetts Amherst",
    location: "Amherst, MA",
    coursework: [],
  },
];

function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-[#1F1F23] bg-[#111114] p-9 transition-all duration-250 ease-out hover:-translate-y-1 hover:border-purple-500 hover:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:-translate-y-1 focus-visible:border-purple-500 focus-visible:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:outline-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.10),transparent_70%)] opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100" />

      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition-colors duration-250 group-hover:bg-purple-500/15 group-hover:text-purple-400">
          <GraduationCap size={20} strokeWidth={1.5} />
        </div>
        <span className="font-mono text-base text-cyan-400">{entry.dateRange}</span>
      </div>

      <h3 className="mb-1 text-lg font-bold leading-snug text-white">
        {entry.degree}
      </h3>
      <p className="mb-4 text-lg text-[#9CA3AF]">
        {entry.school} &middot; {entry.location}
      </p>

      {entry.coursework.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entry.coursework.map((c) => (
            <span
              key={c}
              className="rounded-full border border-cyan-400/35 bg-cyan-400/[0.08] px-3 py-1.5 font-mono text-[13px] text-cyan-400 shadow-[0_0_12px_-2px_rgba(45,212,191,0.25)]"
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-24 px-6 border-t border-white/5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 font-mono text-base uppercase tracking-widest text-cyan-400">
            {"// Education"}
          </p>
          <h2 className="mb-3 text-4xl font-black text-white sm:text-5xl">
            Where I&apos;ve Studied
          </h2>
          <p className="text-lg text-zinc-500">
            A foundation in mathematics and computer science; from undergrad through grad school.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line — left edge on mobile, centered on desktop */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 to-purple-500 md:left-1/2 md:-translate-x-px" />

          <div className="flex flex-col gap-14">
            {entries.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className="relative pl-12 md:pl-0">
                  {/* Node dot on the line */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-9 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-cyan-400 bg-[#0A0A0A] shadow-[0_0_8px_rgba(45,212,191,0.5)] md:left-1/2"
                  />

                  {/* Card — full width on mobile; half width alternating on desktop */}
                  <div
                    className={[
                      "md:w-[calc(50%-28px)]",
                      isLeft ? "md:mr-auto" : "md:ml-auto",
                    ].join(" ")}
                  >
                    <EducationCard entry={entry} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
