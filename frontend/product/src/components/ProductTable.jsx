export default function ProductTable({ products, onDelete }) {
  return (
    <table className="w-full border mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 text-left">Name</th>
          <th className="p-2">Categories</th>
          <th className="p-2">Added On</th>
          <th className="p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p._id} className="border-t">
            <td className="p-2">{p.name}</td>
            <td className="p-2">
              <div className="flex gap-1 flex-wrap">
                {p.categories.map((c) => (
                  <span
                    key={c._id}
                    className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </td>
            <td className="p-2 text-center">
              {new Date(p.createdAt).toLocaleDateString()}
            </td>
            <td className="p-2 text-center">
              <button
                onClick={() => onDelete(p._id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
