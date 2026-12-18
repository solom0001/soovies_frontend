import { Link } from "react-router";
import DeleteItem from "./deleteItem";
import { FaExternalLinkAlt } from "react-icons/fa";

const MoviesList = ({ fetchData, onDelete }) => {
  return (
    <div className="w-full bg-(--border)">
      <div
        className="
      grid grid-cols-[300px_repeat(5,minmax(0,1fr))] h-[55px] items-center gap-4 border-b border-(--border) font-semibold
      bg-(--border) [&>p]:text-[20px] [&>p]:text-left [&>p]:pl-4"
      >
        <p>Title</p>
        <p>Publisher</p>
        <p>Year</p>
        <p>Duration</p>
        <p>Rating</p>
        <p>Actions</p>
      </div>
      {fetchData.map((movie) => (
        <div
          className="hover:bg-(--text-h) transition-all duration-150
            grid grid-cols-[minmax(200px,300px)_repeat(5,minmax(0,1fr))] gap-4 h-[55px] items-center 
            border-b border-(--border) bg-(--card-bg) text- [&>p]:text-left [&>p]:pl-4"
        >
          <Link className="" key={movie.id} to={`/movies/${movie.id}`}>
            <div className="flex justify-between">
              <p className="truncate pl-4 py-3 max-w-[240px]">{movie.Movie}</p>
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
