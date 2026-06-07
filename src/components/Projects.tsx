import { projects } from "@/data/portfolio";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Portfolio
        </h2>
        <p className="mb-4 text-3xl font-bold text-white">Featured Projects</p>
        <p className="mb-12 max-w-2xl text-zinc-400">
          Selected work from my{" "}
          <a
            href="https://github.com/anirudhjaju"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            GitHub
          </a>{" "}
          repositories and freelance portfolio.
        </p>

        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <h3 className="mb-6 text-xl font-semibold text-white">More Projects</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {others.map((project) => (
            <ProjectCard key={project.name} project={project} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  compact = false,
}: {
  project: (typeof projects)[number];
  compact?: boolean;
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-500/40 hover:bg-white/[0.07]"
    >
      <h3 className={`font-semibold text-white group-hover:text-cyan-400 ${compact ? "text-base" : "text-lg"}`}>
        {project.name}
      </h3>
      {!compact && (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>
      )}
      {compact && (
        <p className="mt-2 text-sm text-zinc-500 line-clamp-2">{project.description}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-xs text-cyan-400">
            {t}
          </span>
        ))}
      </div>
      <span className="mt-4 text-xs text-zinc-500 group-hover:text-cyan-400">
        View on GitHub →
      </span>
    </a>
  );
}
