import { useEffect, useState } from "react";

const Search = ({ searchParams, setSearchParams, table }) => {
  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") ?? "",
  );

  // Synchronise input when URL changes.
  useEffect(() => {
    setSearchInput(searchParams.get("search") ?? "");
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      const search = searchInput.trim();

      if (search) {
        params.set("search", search);
      } else {
        params.delete("search");
      }

      params.delete("page");

      return params;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-0">
      <input
        className="w-[380px] h-[48px] border-[1px] border-(--border) bg-(--card-bg) text-[20px] p-2"
        type="text"
        placeholder={`Search ${table}...`}
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <button
        type="submit"
        className="
          hover:bg-(--text-h) transition-all duration-150
          w-[110px] h-[48px] border-[1px] border-(--border)
          bg-(--card-bg) text-[20px]
        "
      >
        Search
      </button>
    </form>
  );
};

export default Search;
