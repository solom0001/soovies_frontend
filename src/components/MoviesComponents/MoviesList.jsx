import { Link } from "react-router";
import DeleteItem from "../UtilityComponents/DeleteItem.jsx";
import { FaExternalLinkAlt } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";

const MoviesList = ({
  fetchData,
  onDelete,
  setSort,
  sort,
  setOrder,
  order,
}) => {
  return (
    <div className="w-full bg-(--border)">
      <div
        className="
    grid grid-cols-[300px_repeat(5,minmax(0,1fr))] h-[55px] items-center gap-4 border-b border-(--border) font-semibold
    bg-(--border) [&>div]:text-[20px] [&>div]:text-left [&>div]:pl-4"
      >
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            setSort("movie_name");
            setOrder(!order);
          }}
        >
          <p>Title</p>
          {sort === "movie_name" && (
            <IoIosArrowUp className={`${order ? "rotate-180" : ""}`} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            setSort("publisher_name");
            setOrder(!order);
          }}
        >
          <p>Publisher</p>
          {sort === "publisher_name" && (
            <IoIosArrowUp className={`${order ? "rotate-180" : ""}`} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            setSort("release_year");
            setOrder(!order);
          }}
        >
          <p>Year</p>
          {sort === "release_year" && (
            <IoIosArrowUp className={`${order ? "rotate-180" : ""}`} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            setSort("duration");
            setOrder(!order);
          }}
        >
          <p>Duration</p>
          {sort === "duration" && (
            <IoIosArrowUp className={`${order ? "rotate-180" : ""}`} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            setSort("avg_rating");
            setOrder(!order);
          }}
        >
          <p>Rating</p>
          {sort === "avg_rating" && (
            <IoIosArrowUp className={`${order ? "rotate-180" : ""}`} />
          )}
        </div>

        <div>
          <p>Actions</p>
        </div>
      </div>
      {fetchData.map((movie) => (
        <div
          className="hover:bg-(--text-h) transition-all duration-150
            grid grid-cols-[minmax(200px,300px)_repeat(5,minmax(0,1fr))] gap-4 h-[55px] items-center 
            border-b border-(--border) bg-(--card-bg) text- [&>p]:text-left [&>p]:pl-4"
        >
          <Link className="" key={movie.id} to={`/movies/${movie.id}`}>
            <div className="flex justify-between">
              <p className="truncate pl-4 py-3 max-w-[240px] hover:underline">
                {movie.Movie}
              </p>
              <FaExternalLinkAlt className=" self-center" />
            </div>
          </Link>
          <p className="truncate">{movie.Publisher}</p>
          <p>{movie.Release}</p>
          <p>{movie.Duration} min</p>
          <p>{movie.Rating || "N/A"}</p>
          <DeleteItem id={movie.id} onDelete={onDelete} table={"movies"} />
        </div>
      ))}
    </div>
  );
};

export default MoviesList;
