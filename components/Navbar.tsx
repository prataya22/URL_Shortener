import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-14 bg-gradient-to-r from-slate-950/95 via-indigo-950/90 to-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-slate-950/20 text-white px-3 flex justify-between items-center">
      <div className="text-2xl font-bold logo">Bitlinks</div>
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
          <Link href="/login">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Login
            </button>
          </Link>
          <Link href="/signup">
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Sign Up
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
