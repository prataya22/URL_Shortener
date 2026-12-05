import Link from "next/link";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden px-5 py-16 text-white sm:px-8">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" />
      <section className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
            Fast. Clean. Reliable.
          </div>
          <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Short links, <span className="text-cyan-300">big impact.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-xl sm:leading-8">
            Turn long, cluttered URLs into memorable links you can share anywhere.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shorten"
              className="rounded-xl bg-cyan-400 px-7 py-3.5 font-bold text-slate-950 shadow-xl shadow-cyan-950/30 transition-all hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              Create a short link
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
