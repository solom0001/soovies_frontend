import { useParams } from "react-router";
import { useOutletContext } from "react-router";
import Details from "../../components/UtilityComponents/DetailsComp";

const Movie = () => {
  const { id } = useParams();

  const outletContext = useOutletContext();

  const movie = outletContext.fetchData.find(
    (movie) => movie.id === Number(id),
  );

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  return (
    <>
      <Details fetchData={movie} />
    </>
  );
};

export default Movie;
