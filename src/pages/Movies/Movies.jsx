import { useOutletContext, Link } from "react-router";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useEffect } from "react";
import MoviesList from "../../components/UtilityComponents/MoviesList";
import Search from "../../components/UtilityComponents/Search";
import Filter from "../../components/UtilityComponents/Filter";

const Movies = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/movies");
  }, [setPath]);

  // console.log("these are the movies:", movies);
  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader title="Movies" buttonText="+ Add movie" />
        <div className="flex gap-4">
          <Search />
          <Filter />
        </div>
        <MoviesList fetchData={fetchData} col={2} />
      </div>
    </>
  );
};

export default Movies;
