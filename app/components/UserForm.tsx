"use client";

import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
export default function UserForm() {
  const [title, setTitle] = useState("");
  const [chef, setChef] = useState("");
  const [description, setDescription] = useState("");
const [category,setCategory]=useState("")
  const [recipes, setRecipes] = useState<any[]>([]);
  const [success, setSuccess] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // FETCH RECIPES
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
      });
  }, []);

  // DELETE RECIPE
  const deleteRecipe = async (id: string) => {
    const res = await fetch("/api/users", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    if (!res.ok) {
      alert("Delete failed ❌");
      return;
    }

    const updatedRecipes = await fetch("/api/users").then((res) =>
      res.json()
    );

    setRecipes(updatedRecipes);
  };

  // ADD / UPDATE
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!title || !chef || !description || !category) {
      alert("All fields required ❌");
      return;
    }

    let res;

    if (editId) {
      res = await fetch("/api/users", {
        method: "PUT",
        body: JSON.stringify({
          id: editId,
          title,
          chef,
          category, 
          description,
        }),
      });
    } else {
      res = await fetch("/api/users", {
        method: "POST",
        body: JSON.stringify({
          title,
          chef,
          category,
          description,
        }),
      });
    }

    if (!res.ok) {
      alert("Something went wrong ❌");
      return;
    }

    const updatedRecipes = await fetch("/api/users").then((res) =>
      res.json()
    );

    setRecipes(updatedRecipes);

    setTitle("");
    setChef("");
    setDescription("");
    setEditId(null);
setCategory("");
    setSuccess(editId ? "Recipe updated ✅" : "Recipe added ✅");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };
const filteredRecipes = recipes.filter((recipe: any) => {

  const matchesSearch =
    recipe.title
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    recipe.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <div>

      {/* FORM */}
      <div className="mb-8">

  <input
    type="text"
    placeholder="Search recipes..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 text-white outline-none focus:border-orange-500"
  />

</div>

<div className="flex flex-wrap gap-3 mb-10">

  {["All", "Italian", "Indian", "Dessert", "Chinese"].map((cat) => (
    <button
      key={cat}
      type="button"
      onClick={() => setSelectedCategory(cat)}
      className={`px-5 py-2 rounded-xl transition font-medium
        ${
          selectedCategory === cat
            ? "bg-orange-500 text-white"
            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
        }`}
    >
      {cat}
    </button>
  ))}

</div>
      <form
        onSubmit={handleSubmit}
        className="bg-slate-950 border border-slate-800 rounded-3xl p-8 mb-10 shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-orange-400">
          {editId ? "✏ Edit Recipe" : "🍕 Add New Recipe"}
        </h2>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Recipe Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-orange-500"
          />
          <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-orange-500"
>
  <option value="">Select Category</option>
  <option value="Italian">Italian</option>
  <option value="Indian">Indian</option>
  <option value="Dessert">Dessert</option>
  <option value="Chinese">Chinese</option>
</select>

          <input
            type="text"
            placeholder="Chef Name"
            value={chef}
            onChange={(e) => setChef(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-orange-500"
          />

          <textarea
            placeholder="Recipe Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded-xl font-semibold"
          >
            {editId ? "Update Recipe" : "Save Recipe"}
          </button>

          {success && (
            <p className="text-green-400 font-medium">
              {success}
            </p>
          )}

        </div>
      </form>

      {/* RECIPE LIST */}
   {filteredRecipes.length === 0 ? (

  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center">

    <h2 className="text-3xl font-bold text-orange-400 mb-4">
      No recipes found 🍕
    </h2>

    <p className="text-slate-400">
      Try another search or category.
    </p>

  </div>

) : (

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {filteredRecipes.map((recipe: any) => (
      <RecipeCard
        key={recipe._id}
        recipe={recipe}
        onEdit={(recipe) => {
          setEditId(recipe._id);
          setTitle(recipe.title);
          setCategory(recipe.category);
          setChef(recipe.chef);
          setDescription(recipe.description);
        }}
        onDelete={deleteRecipe}
      />
    ))}

  </div>

)}
    </div>
  );
}