export const metadata = {
  title: "Contact BitLinks",
  description: "Get in touch with the BitLinks team.",
};

export default function ContactPage() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-3.5rem)] items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-20 text-white">
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

      <section className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl shadow-slate-950/30 backdrop-blur-sm sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Contact us
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          We&apos;d love to hear from you.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-slate-300">
          Have a question, some feedback, or need a hand? Send us an email and
          we&apos;ll be glad to hear from you.
        </p>
        <a
          href="mailto:bit.Link@gmail.com"
          className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          Email bit.Link@gmail.com
        </a>
      </section>
    </main>
  );
}
