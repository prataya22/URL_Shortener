export default function Home() {
  return (
    <main>
      <section className="relative isolate flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 text-white">
        <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-center text-4xl font-bold sm:text-6xl">
            Welcome to <span className="text-cyan-300">BitLinks</span>
          </h1>
          <p className="mt-3 text-center text-lg text-slate-300 sm:text-2xl">
            Your trusted URL Shortener
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/shorten"
              className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Shorten a URL
            </a>
            <a
              href="/about"
              className="rounded-xl border border-white/25 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
