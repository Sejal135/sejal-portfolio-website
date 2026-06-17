import Image from "next/image";
export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-white/5 bg-black">
      <div className="max-w-6xl mx-auto">

        {/* Eyebrow + headline + subtitle */}
        <p className="mb-3 font-mono text-base uppercase tracking-widest text-cyan-400 text-center">
          {"// About"}
        </p>
        <h2 className="mb-3 text-4xl font-black text-white sm:text-5xl text-center">
          Building AI Systems That Ship
        </h2>
        <p className="mb-14 text-lg text-zinc-500 text-center">
          Production-grade software that holds up at scale.
        </p>

        {/* Two-column row: image + paragraphs */}
        <div className="grid gap-10 md:grid-cols-2 mb-14 items-center">
         
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#1F1F23] bg-[#111114] shadow-[0_0_32px_rgba(45,212,191,0.06)]">
          <Image
            src="/aboutmepicture.png"
            alt="Sejal Agarwal"
            fill
            className="object-cover"
          />
          </div>

          {/* Right — three paragraphs */}
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-[#9CA3AF]">
            <p>
              I&apos;m Sejal Agarwal, a Software and AI engineer with a CS master&apos;s
              from UMass Amherst. I build end-to-end software systems from agentic LLM
              tooling and real-time voice agents to the full-stack products that put them
              in front of real users.
            </p>
            <p>
              My work spans large language models (LLMs), agentic AI (MCP, RAG,
              multi-agent design), and the backend and distributed systems that make them
              reliable at scale. I believe the best system isn&apos;t the cleverest one,
              it&apos;s the one that quietly and reliably ships value.
            </p>
            <p>
              Outside of building, I&apos;ve been dancing since I was eight, chase
              adventure sports whenever I get the chance, and happily lose hours exploring
              museums. I stay grounded through the gym, and I bring the same discipline
              and curiosity to my work.
            </p>
          </div>
        </div>

        {/* Bottom blocks — What I build / What I care about */}
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 font-bold text-white">What I build</h3>
            <p className="text-lg leading-relaxed text-[#9CA3AF]">
              Full-stack mobile and web applications, Claude-powered agents, MCP servers, real-time voice
              interfaces, and internal tools that make teams more effective.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-bold text-white">What I care about</h3>
            <p className="text-lg leading-relaxed text-[#9CA3AF]">
              Clean abstractions, fast feedback loops, and shipping things that work. I
              care about the craft of software as much as the outcome.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
