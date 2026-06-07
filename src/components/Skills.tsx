import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="border-y border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Tech Stack
        </h2>
        <p className="mb-12 text-3xl font-bold text-white">Skills & Technologies</p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/10 bg-[#0b0f14] p-6 transition hover:border-cyan-500/30"
            >
              <h3 className="mb-4 font-semibold text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
