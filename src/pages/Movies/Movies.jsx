import { useOutletContext, Link } from "react-router";
import { useEffect } from "react";

const Movies = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/movies");
  }, [setPath]);

  // console.log("these are the movies:", movies);
  return (
    <>
      <h2>Home/Movies page</h2>
      <ul>
        {fetchData.map((movie) => (
          <li key={movie.id} className="flex flex-row gap-3 justify-center">
            <h3>{movie.Movie}</h3>
            <Link to={`/movies/${movie.id}`}>:se mere</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Movies;
