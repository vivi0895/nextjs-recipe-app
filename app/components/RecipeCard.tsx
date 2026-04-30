type RecipeCardProps = {
  recipe: any;
  onEdit: (recipe: any) => void;
  onDelete: (id: string) => void;
};

export default function RecipeCard({
  recipe,
  onEdit,
  onDelete,
}: RecipeCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-orange-500 transition">

      <h2 className="text-2xl font-bold text-orange-400 mb-3">
        🍽 {recipe.title}
      </h2>

      <p className="text-slate-300 mb-3">
        👨‍🍳 {recipe.chef}
      </p>
<p className="text-sm text-orange-300 mb-4">
  🍴 {recipe.category}
</p>
      <p className="text-slate-400 leading-7 mb-6">
        {recipe.description}
      </p>

      <div className="flex gap-3">

        <button
          type="button"
          onClick={() => onEdit(recipe)}
          className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(recipe._id)}
          className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </div>
    </div>
  );
}