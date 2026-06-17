"use client";
import { useState } from "react";
import { Mail, ExternalLink, GitFork, type LucideIcon } from "lucide-react";

type ContactLink = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external: boolean;
};

const contactLinks: ContactLink[] = [
  {
    icon: Mail,
    label: "Email",
    value: "sejalagarwal135@gmail.com",
    href: "mailto:sejalagarwal135@gmail.com",
    external: false,
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "My Profile",
    href: "https://www.linkedin.com/in/sejal-agarwal/",
    external: true,
  },
  {
    icon: GitFork,
    label: "GitHub",
    value: "Sejal135",
    href: "https://github.com/Sejal135",
    external: true,
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    collaboration: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nType of Collaboration: ${form.collaboration}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:sejalagarwal135@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 border-t border-white/5 bg-black"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-base uppercase tracking-widest text-cyan-400">
            {"// Contact"}
          </p>
          <h2 className="mb-3 text-4xl font-black text-white sm:text-5xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto max-w-lg text-lg text-zinc-500">
            Looking for job opportunities, want to collaborate on research, or
            have a project in mind? I&apos;m always open to discussing new
            opportunities.
          </p>
        </div>

        {/* Two-card grid */}
        <div className="grid gap-6 md:grid-cols-2 items-start">
          {/* Left card — Reach out */}
          <div className="flex flex-col rounded-2xl border border-[#1F1F23] bg-[#111114] p-7 h-full">
            <h3 className="mb-6 text-xl font-bold text-white">Reach out</h3>
            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={`${link.label}: ${link.value}`}
                    className="group flex items-center gap-4 rounded-xl border border-[#1F1F23] bg-white/[0.02] px-4 py-3.5 transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-cyan-400/50 focus-visible:outline-none focus-visible:border-cyan-400/50 focus-visible:-translate-y-0.5 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition-colors duration-250 group-hover:bg-cyan-400/20">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-[13px] font-mono uppercase tracking-widest text-zinc-500">
                        {link.label}
                      </p>
                      <p className="text-lg font-medium text-white">
                        {link.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right card — Form */}
          <div className="flex flex-col rounded-2xl border border-[#1F1F23] bg-[#111114] p-7">
            <h3 className="mb-6 text-xl font-bold text-white">
              Send an Email
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block font-mono text-[13px] uppercase tracking-widest text-zinc-500">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#1F1F23] bg-white/[0.03] px-4 py-3 text-base text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-[13px] uppercase tracking-widest text-zinc-500">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#1F1F23] bg-white/[0.03] px-4 py-3 text-base text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-[13px] uppercase tracking-widest text-zinc-500">
                  Type of Collaboration
                </label>
                <div className="relative">
                  <select
                    value={form.collaboration}
                    onChange={(e) =>
                      setForm({ ...form, collaboration: e.target.value })
                    }
                    className="w-full appearance-none rounded-xl border border-[#1F1F23] bg-white/[0.03] px-4 py-3 text-base text-zinc-400 outline-none transition-colors focus:border-cyan-400/50 cursor-pointer"
                  >
                    <option value="">Select...</option>
                    <option value="Full-time Role">Full-time Role</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance / Contract">
                      Freelance / Contract
                    </option>
                    <option value="Research Collaboration">
                      Research Collaboration
                    </option>
                    <option value="Open Source">Open Source</option>
                    <option value="Other">Other</option>
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                    ▾
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-[13px] uppercase tracking-widest text-zinc-500">
                  Message
                </label>
                <textarea
                  placeholder="Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-[#1F1F23] bg-white/[0.03] px-4 py-3 text-base text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-400/50"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl border border-cyan-400/30 bg-cyan-400/10 py-3.5 text-lg font-semibold text-cyan-400 transition-colors duration-250 hover:border-cyan-400/60 hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:border-cyan-400/60"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
