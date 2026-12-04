import Link from "next/link";

export const metadata = {
  title: "About BitLinks",
  description: "Learn how BitLinks makes long URLs easier to share.",
};

const steps = [
  {
    number: "01",
    title: "Add your link",
    description: "Start with the long URL you want to make easier to share.",
  },
  {
    number: "02",
    title: "Choose a short name",
    description: "Give your short link a memorable ending that fits your purpose.",
  },
  {
    number: "03",
    title: "Share it",
    description: "Use your shorter link wherever you want to point people.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-[calc(100vh-3.5rem)] overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-20 text-white">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <section className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            About BitLinks
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            Make every link easier to share.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            BitLinks is a straightforward URL shortener for turning long web
            addresses into clean, memorable links that are easier to share.
          </p>
          <Link
            href="/shorten"
            className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Create a short link
          </Link>
        </section>

        <section id="how-it-works" className="mt-20">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Learn more
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How it works
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <p className="text-sm font-semibold tracking-widest text-cyan-300">
                  {step.number}
                </p>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-7 text-slate-300">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
