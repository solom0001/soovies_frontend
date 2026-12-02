import { useParams } from "react-router";
import { useOutletContext } from "react-router";

const Movie = () => {
  const { id } = useParams();
  const { movies } = useOutletContext();
  const movie = movies.find((movie) => movie.id === Number(id));

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  return (
    <>
      <h1>Movie</h1>
      <h2>Movie name:{movie.title}</h2>
      <h2>yeare:{movie.year}</h2>
      <h2>runtime:{movie.runtime}</h2>
    </>
  );
};

export default Movie;
