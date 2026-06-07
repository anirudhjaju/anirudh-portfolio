import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-400">
            Available for Freelance Work
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="mb-2 text-xl font-semibold text-zinc-200">{profile.title}</p>
          <p className="mb-8 text-base text-zinc-400">{profile.subtitle} · {profile.location}</p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-500 px-7 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-400"
            >
              Get in Touch
            </a>
            <a
              href={profile.links.freelancer}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-400"
            >
              Freelancer Profile
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-500">
            <div>
              <span className="block text-2xl font-bold text-white">{profile.rating}</span>
              Client Rating
            </div>
            <div>
              <span className="block text-2xl font-bold text-white">3+</span>
              Years Experience
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 opacity-60 blur" />
            <img
              src={profile.avatar}
              alt={profile.name}
              className="relative h-64 w-64 rounded-full border-4 border-[#0b0f14] object-cover sm:h-80 sm:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
