import { Server, ScanSearch, Spade, Type, Plane, Landmark, type LucideIcon } from "lucide-react";

type Project = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
};

const projects: Project[] = [
  {
    icon: Server,
    title: "MCP Servers for Agentic AI Tooling",
    description:
      "Bridged the gap between LLM agents and live production systems by standing up 2 MCP servers giving AI agents structured, callable access to real-time data. Authored tools across two domains: developer-platform analytics and a sales deal pipeline returning schema-validated JSON with reusable agent prompts. Programmed in Python (FastMCP) and TypeScript against the GitHub REST API; verified end-to-end via live agent integration in Claude Desktop.",
    tags: ["Python", "FastMCP", "TypeScript", "MCP", "GitHub REST API", "Claude Desktop"],
  },
  {
  icon: Server,
  title: "Local AI Inference & Serving Benchmarks",
  description:
    "Served quantized 1B–3B LLMs (Llama 3.2, Phi-3 mini, Qwen 2.5) on Apple Silicon via Ollama and vLLM-metal, plus CUDA deployments on NVIDIA T4, working within an 8GB unified-memory budget. Built RAG and agentic workflows in LangChain behind a Dockerized FastAPI service, and benchmarked TTFT, inter-token latency, and throughput separately to diagnose small-model tool-calling failures.",
  tags: ["Python", "Ollama", "vLLM", "LangChain", "FastAPI", "Docker"],
  },
  {
    icon: Type,
    title: "Text Augmentation using LLM",
    description:
      "Text classification pipeline benchmarking GPT-2 data augmentation against SMOTE on the AG News dataset (120K records). Evaluated across four constructed imbalance patterns, surfacing a precision-recall tradeoff where unprompted generation hit 0.92 precision at 0.41 recall.",
    tags: ["Python", "Hugging Face", "GPT-2", "Scikit-learn", "SMOTE", "Transformers"],
    githubUrl: "https://github.com/Sejal135/Text-Augmentation-using-LLM"
  },
  {
    icon: ScanSearch,
    title: "SparkSight: Intelligent Visual Retrieval",
    description:
      "Distributed image-processing pipeline using PySpark + Kafka to stream and preprocess 31K images. GPU-accelerated CLIP inference with Pinecone vector search achieving sub-second query times for 95% of requests.",
    tags: ["PySpark", "Kafka", "CLIP", "Pinecone", "LlamaIndex", "FastAPI"],
    githubUrl: "https://github.com/Sejal135/532Project"
  },
  {
    icon: Spade,
    title: "Frontier Explorer: Poker AI Agent",
    description:
      "Hybrid agent combining α-β pruning with a CNN heuristic for real-time strategic play. Implemented k-best self-play with Elo ranking and Monte Carlo Tree Search (MCTS), increasing win rate by over 15%.",
    tags: ["Python", "PyTorch", "CNN", "MCTS"],
  },
  {
    icon: Plane,
    title: "JetSetGo: Travel Social Media App",
    description:
      "Full-stack travel social platform built as Project Manager. Led frontend–backend integration across React, Spring Boot, and Supabase with Google OAuth, real-time chat, and Figma-prototyped UI.",
    tags: ["React", "Spring Boot", "Supabase", "Google OAuth", "Figma"],
    githubUrl: "https://github.com/Sejal135/520GroupProject4",
  },
  {
    icon: Landmark,
    title: "Loan Patterns & Borrower Demographics",
    description:
      "Analyzed 39K US loan records to identify default drivers and borrower risk segments. Built interactive Tableau and PowerBI dashboards visualizing repayment patterns, borrower personas, and state-level disparities.",
    tags: ["Python", "SQL", "Tableau", "PowerBI"],
  },
];

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <article className="group relative flex flex-col rounded-2xl border border-[#1F1F23] bg-[#111114] p-7 transition-all duration-250 ease-out hover:-translate-y-1 hover:border-purple-500 hover:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:-translate-y-1 focus-visible:border-purple-500 focus-visible:shadow-[0_0_32px_rgba(168,85,247,0.15)] focus-visible:outline-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.10),transparent_70%)] opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100" />

      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition-colors duration-250 group-hover:bg-purple-500/15 group-hover:text-purple-400">
          <Icon size={22} strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-bold leading-snug text-white">{project.title}</h3>
      </div>

      <p className="mb-5 flex-1 text-base leading-relaxed text-[#9CA3AF]">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-cyan-400/35 bg-cyan-400/[0.08] px-3 py-1.5 font-mono text-[13px] text-cyan-400 shadow-[0_0_12px_-2px_rgba(45,212,191,0.25)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 text-base text-zinc-500 transition-colors hover:text-white"
        >
          GitHub →
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 px-6 border-t border-white/5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-base uppercase tracking-widest text-cyan-400">
            {"// Projects"}
          </p>
          <h2 className="mb-3 text-4xl font-black text-white sm:text-5xl">
            What I&apos;ve Built
          </h2>
          <p className="text-lg text-zinc-500">
            A selection of AI-powered products and tools.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
