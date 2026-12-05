"use client";
import { useState } from "react";
import Link from "next/link";

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setgenerated] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setError("");
    setgenerated("");
    setCopied(false);
    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, shorturl }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to generate URL.");
        return;
      }

      const generatedUrl = `${window.location.origin}/${shorturl}`;
      setgenerated(generatedUrl);
      window.alert(`Your short link is ready:\n${generatedUrl}`);
    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(generated);
    setCopied(true);
  };

  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden px-5 py-12 text-white sm:px-8 sm:py-16">
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" />
      <section className="glass-panel relative z-10 mx-auto w-full max-w-xl rounded-3xl p-6 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
          URL generator
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Create a short link
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
          Add your destination and choose a memorable short name.
        </p>

        <div className="mt-7 flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
            Destination URL
            <input
              type="url"
              value={url}
              className="field"
              placeholder="https://example.com/a-long-page"
              onChange={(event) => seturl(event.target.value)}
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
            Short name
            <div className="flex items-center overflow-hidden rounded-[0.875rem] border border-white/12 bg-slate-950/42 focus-within:border-cyan-300/70 focus-within:ring-4 focus-within:ring-cyan-300/10">
              <input
                type="text"
                value={shorturl}
                className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3.5 text-white outline-none placeholder:text-slate-500"
                placeholder="my-link"
                onChange={(event) => setshorturl(event.target.value)}
              />
            </div>
          </label>

          <button
            type="button"
            onClick={generate}
            disabled={loading}
            className="mt-1 rounded-xl bg-cyan-400 px-5 py-3.5 font-bold text-slate-950 shadow-xl shadow-cyan-950/30 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate link"}
          </button>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-200"
            >
              {error}
            </p>
          )}
        </div>

        {generated && (
          <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-cyan-300/8 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
              Your short link
            </p>
            <div className="mt-3 flex min-w-0 flex-col gap-3 sm:flex-row">
              <Link
                target="_blank"
                href={generated}
                className="min-w-0 flex-1 truncate rounded-lg bg-slate-950/40 px-3 py-2.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                {generated}
              </Link>
              <button
                type="button"
                onClick={copyLink}
                className="rounded-lg border border-white/12 bg-white/8 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/12"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Shorten;
