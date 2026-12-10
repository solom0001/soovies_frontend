import { useEffect, useState } from "react";

const Search = () => {
  const [searchInput, setSearchInput] = useState();
  return (
    <>
      <form action="submit" className=" flex gap-0">
        <input
          className="w-[380px] h-[48px] border-[1px] border-(--border) bg-(--card-bg) text-[20px] p-2"
          type="text"
          placeholder="Search movies..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="hover:bg-(--text-h) transition-all duration-150
        w-[110px] h-[48px] border-[1px] border-(--border) bg-(--card-bg) text-[20px] "
        >
          Search
        </button>
      </form>
    </>
  );
};

export default Search;
