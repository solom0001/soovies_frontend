import { useOutletContext, Link } from "react-router";

const Movies = () => {
  const outletContext = useOutletContext();

  return (
    <>
      <h2>Home/Movies page</h2>
      <ul>
        {outletContext.movies.map((movie) => (
          <li key={movie.id} className="flex flex-row gap-3 justify-center">
            <h3>{movie.title}</h3>
            <Link to={`/movies/${movie.id}`}>:se mere</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Movies;
