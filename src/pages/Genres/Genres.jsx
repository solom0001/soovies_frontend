import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import GenresList from "../../components/UtilityComponents/GenresList";
import Pagination from "../../components/UtilityComponents/Pagination";
import AddGenre from "../../components/AddGenre/AddGenre";

const Genres = () => {
  const { fetchData, totalCount, loading, error, setPath, refreshData } =
    useOutletContext();

  const [showAddGenre, setShowAddGenre] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const amount = 10;

  useEffect(() => {
    setPath(`/genres?amount=${amount}&page=${page}`);
  }, [page, setPath]);

  const totalPages = Math.ceil(totalCount / amount);
  const hasNextPage = page < totalPages;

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
            <GenresList fetchData={fetchData} />

            <Pagination
              page={page}
              setSearchParams={setSearchParams}
              hasNextPage={hasNextPage}
            />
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
