export default function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="Search by product name..."
      className="input w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
