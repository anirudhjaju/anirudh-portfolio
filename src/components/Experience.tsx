import { education, experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="border-y border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Career
        </h2>
        <p className="mb-12 text-3xl font-bold text-white">Experience & Education</p>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">Work Experience</h3>
            <div className="space-y-6">
              {experience.map((job) => (
                <div
                  key={job.company + job.role}
                  className="relative border-l-2 border-cyan-500/40 pl-6"
                >
                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-cyan-400" />
                  <p className="text-sm text-cyan-400">{job.period}</p>
                  <h4 className="mt-1 font-semibold text-white">{job.role}</h4>
                  <p className="text-sm text-zinc-400">
                    {job.company} · {job.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">Education</h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-white/10 bg-[#0b0f14] p-6"
                >
                  <p className="text-sm text-cyan-400">{edu.period}</p>
                  <h4 className="mt-1 font-semibold text-white">{edu.degree}</h4>
                  <p className="text-sm text-zinc-400">{edu.institution}</p>
                  <p className="mt-2 text-sm text-zinc-500">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
