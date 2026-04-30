import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-950 border-b border-slate-800 px-6 py-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LOGO */}
        <div>
          <h1 className="text-3xl font-bold text-orange-500">
            🍽 NYC Recipes
          </h1>
        </div>

        {/* NAV LINKS */}
        <div className="flex gap-6 text-slate-300">

          <Link
            href="/"
            className="hover:text-orange-400 transition"
          >
            Home
          </Link>

          <Link
            href="/recipes"
            className="hover:text-orange-400 transition"
          >
            Recipes
          </Link>

        </div>

      </div>
    </nav>
  );
}