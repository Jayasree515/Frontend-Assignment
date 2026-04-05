import Icons from "../../icons/Icons";

export default function SearchInput({ value, onChange, placeholder = "Search...", className = "" }) {
  return (
    <div
      className={`flex items-center gap-2 px-2.5 py-[7px] border border-gray-200 rounded-lg bg-white ${className}`}
    >
      <span className="text-gray-400 flex flex-shrink-0">{Icons.search}</span>
      <input
        className="border-none bg-transparent outline-none text-[13px] text-gray-700 placeholder:text-gray-400 w-full"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
