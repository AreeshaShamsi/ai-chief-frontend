import { Search } from "lucide-react";

function SearchInput({ className = "", ...props }) {
  return (
    <label
      className={`flex h-11 w-full items-center gap-3 rounded-xl bg-[#F8FAFC] px-4 text-[#60718A] ring-1 ring-[#E5E7EB] focus-within:ring-[#CBD5E1] sm:max-w-[360px] ${className}`}
    >
      <Search size={18} strokeWidth={2.2} />
      <input
        className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-[#0B1B35] outline-none placeholder:text-[#60718A]"
        placeholder="Search leads..."
        type="search"
        {...props}
      />
    </label>
  );
}

export default SearchInput;
