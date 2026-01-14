export default function Pagination({ totalPages, page, setPage }) {
  return (
    <div className="flex gap-2 justify-center mt-4">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-1 border rounded
          ${page === i + 1 ? "bg-black text-white" : ""}`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
