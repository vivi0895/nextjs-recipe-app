import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";

export default function RecipesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white p-6">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-bold text-orange-500 mb-4">
            🍽 Recipes
          </h1>

          <p className="text-slate-400 mb-10">
            Manage your recipes here.
          </p>

          <UserForm />

        </div>

      </main>
    </>
  );
}