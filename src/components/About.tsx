import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          About Me
        </h2>
        <p className="mb-12 text-3xl font-bold text-white">Who I Am</p>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="mb-6 text-lg leading-relaxed text-zinc-400">{profile.bio}</p>
            <p className="text-lg leading-relaxed text-zinc-400">
              I&apos;m actively looking for freelance opportunities where I can collaborate with
              innovative teams on impactful projects in AI/ML and data science. Skilled in building
              predictive models, creating interactive dashboards with Streamlit, and working with
              Generative AI and LLMs to automate business processes.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-4 font-semibold text-white">Quick Info</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-zinc-500">Location</dt>
                <dd className="text-zinc-300">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Current Role</dt>
                <dd className="text-zinc-300">{profile.subtitle}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:underline">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Phone</dt>
                <dd className="text-zinc-300">{profile.phone}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
