import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-14 bg-linear-to-r from-slate-950/95 via-indigo-950/90 to-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-slate-950/20 text-white px-3 flex justify-between items-center">
      <div className="text-2xl font-bold logo"><Link href="/">BitLinks</Link></div>
      <ul className="flex gap-4 items-center">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li> 
        <li>
          <Link href="/shorten">Shorten</Link>
        </li>
        <li>
          <Link href="/contact">Contact Us</Link>
        </li>
        <li className="flex gap-3">
          <Link href="/shorten">
            <button className="bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 font-semibold py-2 px-4 rounded-xl">
              Try Now
            </button>
          </Link>
          <Link href="/signup">
            <button className="bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-950/30 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 font-semibold py-2 px-4 rounded-xl">
              Sign Up
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
