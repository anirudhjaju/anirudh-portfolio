import { profile, reviews } from "@/data/portfolio";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Testimonials
        </h2>
        <p className="mb-12 text-3xl font-bold text-white">Client Reviews</p>

        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <StatCard label="On Time" value={profile.stats.onTime} />
          <StatCard label="On Budget" value={profile.stats.onBudget} />
          <StatCard label="Accept Rate" value={profile.stats.acceptRate} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <div
              key={review.client}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{review.client}</p>
                  <p className="text-sm text-zinc-500">{review.project}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <span className="text-lg font-bold">{review.rating}</span>
                  <span>★</span>
                </div>
              </div>
              <p className="mb-4 italic leading-relaxed text-zinc-400">&ldquo;{review.text}&rdquo;</p>
              <div className="flex flex-wrap gap-2">
                {review.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
          See more on my{" "}
          <a
            href={profile.links.freelancer}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline"
          >
            Freelancer profile
          </a>
        </p>
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0f14] p-6 text-center">
      <p className="text-3xl font-bold text-cyan-400">{value}</p>
      <p className="mt-1 text-sm text-zinc-500">{label}</p>
    </div>
  );
}
