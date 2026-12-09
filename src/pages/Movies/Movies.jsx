import { useOutletContext, Link } from "react-router";
import PageHeader from "../../components/PageHeader/PageHeader";

const Movies = () => {
  const outletContext = useOutletContext();

  return (
    <>
      <PageHeader title="Movies" buttonText="+ Add movie" />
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
