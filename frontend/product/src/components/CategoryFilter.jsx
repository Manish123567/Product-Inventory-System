export default function CategoryFilter({ categories, selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {categories.map((cat) => (
        <button
          key={cat._id}
          onClick={() => onChange(cat._id)}
          className={`px-3 py-1 rounded-full border text-sm
          ${
            selected.includes(cat._id)
              ? "bg-green-600 text-white"
              : "bg-gray-100"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
