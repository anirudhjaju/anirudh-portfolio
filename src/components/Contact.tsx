import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Contact
        </h2>
        <p className="mb-4 text-3xl font-bold text-white">Let&apos;s Work Together</p>
        <p className="mx-auto mb-10 max-w-xl text-zinc-400">
          Open to freelance projects in Machine Learning, Data Science, and AI. Reach out to
          discuss your next project.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-cyan-500 px-8 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50"
          >
            {profile.phone}
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <SocialLink href={profile.links.github} label="GitHub" />
          <SocialLink href={profile.links.linkedin} label="LinkedIn" />
          <SocialLink href={profile.links.freelancer} label="Freelancer" />
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-zinc-400 transition hover:text-cyan-400"
    >
      {label} →
    </a>
  );
}
