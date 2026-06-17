import { Code2, Library, Layers, Cloud, BrainCircuit, Bot, type LucideIcon } from "lucide-react";

type SkillGroup = {
  icon: LucideIcon;
  title: string;
  skills: string[];
};

const groups: SkillGroup[] = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["Python", "Java", "C++", "TypeScript", "JavaScript", "Swift", "QT", "QML", "HTML", "CSS", "CUDA", "R", "Go", "Scala"],
  },
  {
    icon: Library,
    title: "Libraries",
    skills: ["React", "FastAPI", "FastMCP", "NumPy", "Scikit-Learn", "Pandas", "Matplotlib", "NLTK", "NPM"],
  },
  {
    icon: Layers,
    title: "Technologies",
    skills: ["Next.js", "Vercel", "Render", "Supabase", "Docker", "Kubernetes", "Twilio", "PowerBI", "REST API", "MySQL", "PostgreSQL", "Salesforce CRM", "Figma", "Linux", "Git"],
  },
  {
    icon: Cloud,
    title: "Cloud & Data",
    skills: ["AWS (S3, EC2)", "Spark", "Kafka", "Salesforce Data Cloud"],
  },
  {
    icon: BrainCircuit,
    title: "AI / ML",
    skills: ["PyTorch", "TensorFlow", "Transformers", "RAG", "LlamaIndex", "CLIP", "LLM", "MCP", "Prompt Engineering", "Claude API", "Retell AI", "Firecrawl", "Pinecone", "AI Agents"],
  },
  {
    icon: Bot,
    title: "AI Dev Tools",
    skills: ["Claude Code", "Codex", "Cursor"],
  },
];

function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = group.icon;
  return (
    <article className="group relative flex flex-col rounded-2xl border border-[#1F1F23] bg-[#111114] p-7 transition-all duration-250 ease-out hover:-translate-y-1 hover:border-purple-500 hover:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:-translate-y-1 focus-visible:border-purple-500 focus-visible:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:outline-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.10),transparent_70%)] opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100" />

      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition-colors duration-250 group-hover:bg-purple-500/15 group-hover:text-purple-400">
          <Icon size={22} strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-bold leading-snug text-white">{group.title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-cyan-400/35 bg-cyan-400/[0.08] px-3 py-1.5 font-mono text-[13px] text-cyan-400 shadow-[0_0_12px_-2px_rgba(45,212,191,0.25)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 border-t border-white/5 bg-black"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-base uppercase tracking-widest text-cyan-400">
            {"// Skills"}
          </p>
          <h2 className="mb-3 text-4xl font-black text-white sm:text-5xl">
            Technical Toolkit
          </h2>
          <p className="text-lg text-zinc-500">
            From full-stack engineering to agentic AI, model development, and the infra that ships it, the tools I reach for most.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {groups.map((g) => (
            <SkillCard key={g.title} group={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
