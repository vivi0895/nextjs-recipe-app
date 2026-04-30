import Link from "next/link";
import Counter from "../app/components/vivi";
import Navbar from "./components/Navbar";

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default async function Home() {
  const users = await getUsers();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-10">

          <div className="mb-10">
            <h1 className="text-5xl font-bold text-orange-500 mb-3">
              🍽 NYC Recipe App
            </h1>

            <p className="text-slate-400 text-lg">
              Discover, create and manage your favorite recipes.
            </p>
          </div>

          {/* USER CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {users.map((user: any) => (
              <Link key={user.id} href={`/user/${user.id}`}>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-orange-500 hover:scale-[1.02] transition duration-300 shadow-lg">

                  <h2 className="text-2xl font-semibold mb-2 text-orange-400">
                    {user.name}
                  </h2>

                  <p className="text-slate-400 mb-2">
                    {user.email}
                  </p>

                  <p className="text-sm text-slate-500">
                    Click to view profile →
                  </p>

                </div>
              </Link>
            ))}
          </div>

          {/* COUNTER */}
          <div className="mb-12">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

              <h2 className="text-2xl font-bold mb-4 text-orange-400">
                Counter Component
              </h2>

              <Counter />

            </div>
          </div>

         <div className="text-center mt-20">

  <h2 className="text-4xl font-bold mb-6">
    Ready to create recipes?
  </h2>

  <Link
    href="/recipes"
    className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl text-lg font-semibold"
  >
    Go To Recipes
  </Link>

</div>

        </section>
      </main>
    </>
  );
}