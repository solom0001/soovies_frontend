import { useEffect, useState } from "react";

const Search = () => {
  const [searchInput, setSearchInput] = useState();
  return (
    <>
      <form action="submit" className=" flex gap-0">
        <input
          className="w-[380px] h-[48px] border-[1px] bg-[#191919] border-[#343434] text-[20px] p-2"
          type="text"
          placeholder="Search movies..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="hover:bg-[#ec0766] hover:text-[#191919] transition-all duration-150
        w-[110px] h-[48px] border-[1px] bg-[#191919] border-[#343434] text-[20px] "
        >
          Search
        </button>
      </form>
    </>
  );
};

export default Search;
