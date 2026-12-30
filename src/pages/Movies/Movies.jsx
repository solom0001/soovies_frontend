import { useOutletContext, useSearchParams } from "react-router";
import PageHeader from "../../components/UtilityComponents/PageHeader/PageHeader";
import { useEffect, useState } from "react";
import MoviesList from "../../components/MoviesComponents/MoviesList";
import Search from "../../components/UtilityComponents/Search";
import Filter from "../../components/MoviesComponents/Filter";
import Pagination from "../../components/UtilityComponents/Pagination";
import AddMovie from "../../components/MoviesComponents/AddMovie";

const Movies = () => {
  const [showAddMovie, setShowAddMovie] = useState(false);

  const { fetchData, setData, loading, error, setPath, refreshData } =
    useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("");
  const [order, setOrder] = useState(false);

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") ?? "";
  const genre = searchParams.get("genre") ?? "";

  const amount = 10;

  useEffect(() => {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (genre) {
      params.set("genre", genre);
    }

    if (sort) {
      params.set("sort", sort);
    }

    params.set("order", order ? "ASC" : "DESC");

    setPath(`/movies?${params.toString()}`);
  }, [search, genre, sort, order, setPath]);

  const totalPages = Math.ceil(fetchData.length / amount);
  const hasNextPage = page < totalPages;

  const displayedItems = fetchData.slice((page - 1) * amount, page * amount);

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
        <div className="flex justify-between">
          <div className="flex gap-4">
            <Search
              table={"movies"}
              searchParams={searchParams}
              setSearchParams={setSearchParams}
            />

            <Filter />
          </div>
          <Pagination
            page={page}
            setSearchParams={setSearchParams}
            hasNextPage={hasNextPage}
          />
        </div>

        {loading ? (
          <p>Loading movies...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <MoviesList
              fetchData={displayedItems}
              setSort={setSort}
              sort={sort}
              setOrder={setOrder}
              order={order}
              onDelete={(deletedId) => {
                setData((prev) =>
                  prev.filter((movie) => movie.id !== deletedId),
                );
                refreshData();
              }}
            />
          </>
        )}
      </div>
    </>
  );
};

export default Movies;
