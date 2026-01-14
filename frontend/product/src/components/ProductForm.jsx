import { useState } from "react";

export default function ProductForm({ categories, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    quantity: "",
    categories: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const toggleCategory = (id) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter((c) => c !== id)
        : [...prev.categories, id]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || form.quantity === "") return;
    onSubmit(form);
    setForm({ name: "", description: "", quantity: "", categories: [] });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow mb-6"
    >
      <h2 className="text-xl font-semibold mb-4">Add Product</h2>

      <input
        name="name"
        placeholder="Product Name"
        className="input"
        value={form.name}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        className="input mt-3"
        value={form.description}
        onChange={handleChange}
      />

      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        className="input mt-3"
        value={form.quantity}
        onChange={handleChange}
      />

      <div className="mt-4">
        <p className="font-medium mb-2">Categories</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat._id}
              onClick={() => toggleCategory(cat._id)}
              className={`px-3 py-1 rounded-full text-sm border
              ${
                form.categories.includes(cat._id)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded">
        Add Product
      </button>
    </form>
  );
}
