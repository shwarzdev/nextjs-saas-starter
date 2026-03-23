import Link from "next/link";

const features = [
  {
    title: "Instant short links",
    desc: "Paste a URL, get a short link in under a second. No setup required.",
  },
  {
    title: "Click analytics",
    desc: "See exactly how many times each link has been clicked. Simple, no fluff.",
  },
  {
    title: "Your own dashboard",
    desc: "All your links in one place. Delete what you don't need, keep what you do.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["Up to 20 links", "Click tracking", "GitHub login"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    features: ["Unlimited links", "Click tracking", "Custom slugs", "Priority support"],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "per month",
    features: ["Everything in Pro", "5 team members", "Shared dashboard", "API access"],
    cta: "Contact us",
    highlighted: false,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">snip</span>
          <Link
            href="/dashboard"
            className="text-sm bg-zinc-100 text-zinc-900 px-4 py-1.5 rounded-md hover:bg-zinc-200 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* hero */}
        <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          <div className="inline-block text-xs font-medium bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
            Open beta
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-5 leading-tight">
            Shorten links,
            <br />
            <span className="text-zinc-400">track clicks.</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10">
            Create short links in seconds. See how many people actually clicked them.
            No ads, no bloat.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-zinc-100 text-zinc-900 font-medium px-6 py-2.5 rounded-md hover:bg-zinc-200 transition-colors"
          >
            Start for free
          </Link>
        </section>

        {/* features */}
        <section className="max-w-5xl mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6"
              >
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* pricing */}
        <section className="max-w-5xl mx-auto px-6 pb-24">
          <h2 className="text-2xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg border p-6 flex flex-col ${
                  plan.highlighted
                    ? "border-zinc-400 bg-zinc-900"
                    : "border-zinc-800 bg-zinc-900/50"
                }`}
              >
                {plan.highlighted && (
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-3">
                    Most popular
                  </span>
                )}
                <div className="mb-4">
                  <p className="text-sm text-zinc-400">{plan.name}</p>
                  <p className="text-3xl font-bold mt-1">
                    {plan.price}
                    <span className="text-sm font-normal text-zinc-400 ml-1">
                      /{plan.period}
                    </span>
                  </p>
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="text-sm text-zinc-300 flex items-center gap-2">
                      <span className="text-zinc-500">—</span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`text-sm text-center py-2 rounded-md transition-colors ${
                    plan.highlighted
                      ? "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                      : "border border-zinc-700 text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* cta */}
        <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
          <div className="border border-zinc-800 rounded-lg py-16 px-6">
            <h2 className="text-2xl font-bold mb-3">Ready to get started?</h2>
            <p className="text-zinc-400 mb-8 text-sm">
              Sign in with GitHub and start shortening links in under a minute.
            </p>
            <Link
              href="/dashboard"
              className="inline-block bg-zinc-100 text-zinc-900 font-medium px-6 py-2.5 rounded-md hover:bg-zinc-200 transition-colors"
            >
              Create your account
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 px-6 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-sm text-zinc-500">
          <span>snip</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </div>
  );
}
