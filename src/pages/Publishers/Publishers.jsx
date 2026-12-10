import { useOutletContext, useSearchParams } from "react-router";
import { useEffect } from "react";
import PublishersList from "../../components/UtilityComponents/PublishersList";
import Pagination from "../../components/UtilityComponents/Pagination";

const Publishers = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  useEffect(() => {
    setPath(`/publishers?amount=10&page=${page}`);
  }, [page, setPath]);

  const hasNextPage = fetchData.length === 10;

  return (
    <>
      <div className="flex flex-col gap-8">
        <h2>User page</h2>

        {loading ? (
          <p>Loading movies...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <PublishersList fetchData={fetchData} />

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

export default Publishers;
