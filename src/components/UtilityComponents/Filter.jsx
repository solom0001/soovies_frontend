import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

const API_URL = "http://localhost:3000";

const Filter = () => {
  const [genres, setGenres] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const fetchGenres = async () => {
      const response = await fetch(`${API_URL}/genres?amount=100&page=1`);
      const data = await response.json();

      setGenres(data.genres ?? []);
    };

    fetchGenres();
  }, []);

  const handleChange = (e) => {
    const genre = e.target.value;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (genre) {
        params.set("genre", genre);
      } else {
        params.delete("genre");
      }

      params.delete("page");

      return params;
    });
  };

  return (
    <div className="h-[48px] overflow-hidden">
      <select
        className="hover:cursor-pointer w-[250px] h-[48px] border-[1px] border-(--border) bg-(--card-bg) text-[20px] px-2"
        id="genre"
        name="genre"
        value={searchParams.get("genre") ?? ""}
        onChange={handleChange}
      >
        <option value="">Filter by Genre</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.genre}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
