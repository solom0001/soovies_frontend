
import { useOutletContext, Link, useSearchParams } from "react-router";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useEffect } from "react";

import MoviesList from "../../components/UtilityComponents/MoviesList";
import Search from "../../components/UtilityComponents/Search";
import Filter from "../../components/UtilityComponents/Filter";
import Pagination from "../../components/UtilityComponents/Pagination";

const Movies = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  // Fetch movies whenever the page changes
  useEffect(() => {
    setPath(`/movies?amount=10&page=${page}`);
  }, [page, setPath]);

  const hasNextPage = fetchData.length === 10;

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

      {loading ? (
        <p>Loading movies...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <MoviesList fetchData={fetchData} />

          <Pagination
            page={page}
            setSearchParams={setSearchParams}
            hasNextPage={hasNextPage}
          />
        </>
      )}
    </div>
  );
};

export default Movies;
