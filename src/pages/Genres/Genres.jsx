import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/UtilityComponents/PageHeader/PageHeader";
import GenresList from "../../components/GenresComponents/GenresList";
import Pagination from "../../components/UtilityComponents/Pagination";
import AddGenre from "../../components/GenresComponents/AddGenre";

const Genres = () => {
  const { fetchData, loading, error, setPath, refreshData } =
    useOutletContext();

  const [showAddGenre, setShowAddGenre] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const amount = 10;

  useEffect(() => {
    setPath(`/genres?amount=${amount}&page=${page}`);
  }, [page, setPath]);

  const hasNextPage = fetchData.length === amount;

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Genres"
          buttonText="+ Add genre"
          onClick={() => setShowAddGenre(true)}
        />

        {loading ? (
          <p>Loading genres...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <Pagination
              page={page}
              setSearchParams={setSearchParams}
              hasNextPage={hasNextPage}
            />
            <GenresList fetchData={fetchData} />
          </>
        )}
      </div>

      {showAddGenre && (
        <AddGenre
          onClose={() => setShowAddGenre(false)}
          onSuccess={refreshData}
        />
      )}
    </>
  );
};

export default Genres;
