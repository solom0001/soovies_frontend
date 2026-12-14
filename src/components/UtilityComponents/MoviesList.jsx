import { Link } from "react-router";

const MoviesList = ({ fetchData }) => {
  return (
    <div className="w-full bg-(--border)">
      <div
        className="
      grid grid-cols-6 h-[55px] items-center gap-4 border-b border-(--border) font-semibold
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
        <Link key={movie.id} to={`/movies/${movie.id}`}>
          <div
            className="hover:bg-(--text-h) transition-all duration-150
            grid grid-cols-6 gap-4 h-[55px] items-center 
          border-b border-(--border) bg-(--card-bg) text-white [&>p]:text-left [&>p]:pl-4"
          >
            <p className="truncate">{movie.Movie}</p>
            <p>{movie.Publisher}</p>
            <p>{movie.Release}</p>
            <p>{movie.Duration} min</p>
            <p>{movie.Rating || "N/A"}</p>
            <p>Actions</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default MoviesList;
