import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          <span className="text-cyan-300">Bit</span>Links
        </Link>
        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
        <li>
          <Link className="transition-colors hover:text-cyan-300" href="/">Home</Link>
        </li>
        <li>
          <Link className="transition-colors hover:text-cyan-300" href="/about">About</Link>
        </li> 
        <li>
          <Link className="transition-colors hover:text-cyan-300" href="/shorten">Shorten</Link>
        </li>
        <li>
          <Link className="transition-colors hover:text-cyan-300" href="/contact">Contact</Link>
        </li>
        </ul>
        <Link
          href="/shorten"
          className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/20 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 sm:px-5"
        >
          Try now
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
