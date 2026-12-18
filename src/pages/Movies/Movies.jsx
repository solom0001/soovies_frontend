import { useOutletContext, useSearchParams } from "react-router";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useEffect, useState } from "react";
import MoviesList from "../../components/UtilityComponents/MoviesList";
import Search from "../../components/UtilityComponents/Search";
import Filter from "../../components/UtilityComponents/Filter";
import Pagination from "../../components/UtilityComponents/Pagination";
import AddMovie from "../../components/AddMovie/AddMovie";

const Movies = () => {
  const [showAddMovie, setShowAddMovie] = useState(false);

  const {
    fetchData,
    totalCount,
    setData,
    loading,
    error,
    setPath,
    refreshData,
  } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const search = searchParams.get("search") ?? "";
  const genre = searchParams.get("genre") ?? "";
  const amount = 10;

  useEffect(() => {
    const params = new URLSearchParams({
      amount: amount,
      page: String(page),
    });

    if (search) {
      params.set("search", search);
    }

    if (genre) {
      params.set("genre", genre);
    }

    setPath(`/movies?${params.toString()}`);
  }, [page, search, genre, setPath]);

  const totalPages = Math.ceil(totalCount / amount);
  const hasNextPage = page < totalPages;

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Movies"
          buttonText="+ Add movie"
          onClick={() => setShowAddMovie(true)}
        />

        {showAddMovie && (
          <AddMovie
            onClose={() => setShowAddMovie(false)}
            onSuccess={refreshData}
          />
        )}

        <div className="flex gap-4">
          <Search
            table={"movies"}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
          />

          <Filter />
        </div>

        {loading ? (
          <p>Loading movies...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <MoviesList
              fetchData={fetchData}
              onDelete={(deletedId) => {
                setData((prev) =>
                  prev.filter((movie) => movie.id !== deletedId),
                );
                refreshData();
              }}
            />

            <Pagination
              page={page}
              setSearchParams={setSearchParams}
              hasNextPage={hasNextPage}
            />
          </>
        )}
      </div>
    </>
  );
};

export default Movies;
