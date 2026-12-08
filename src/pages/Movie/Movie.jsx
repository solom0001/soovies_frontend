import { useParams } from "react-router";
import { useOutletContext } from "react-router";

const Movie = () => {
  const { id } = useParams();

  const outletContext = useOutletContext();

  const movie = outletContext.fetchData.find((movie) => movie.id === Number(id));

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  return (
    <>
      <h1>Movie</h1>
      <h2>Movie name:{movie.Movie}</h2>
      <h2>year:{movie.Release}</h2>
      <h2>runtime:{movie.Duration}</h2>
    </>
  );
};

export default Movie;
