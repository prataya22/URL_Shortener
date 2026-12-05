import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export const instant = false;

type PageProps = {
  params: Promise<{ url: string }>;
};

export default async function Page({ params }: PageProps) {
  const { url: shorturl } = await params;
  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const document = await collection.findOne({ shorturl });

  if (!document) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <section className="glass-panel w-full max-w-lg rounded-3xl p-8 text-center sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">404</p>
          <h1 className="mt-3 text-3xl font-bold">Short link not found</h1>
          <p className="mt-3 text-slate-300">This link may be incorrect or has expired.</p>
        </section>
      </main>
    );
  }

  if (typeof document.url !== "string") {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <section className="glass-panel w-full max-w-lg rounded-3xl p-8 text-center sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-300">Invalid link</p>
          <h1 className="mt-3 text-3xl font-bold">Configuration unavailable</h1>
          <p className="mt-3 text-slate-300">The destination for this short link is invalid.</p>
        </section>
      </main>
    );
  }

  redirect(document.url);
}