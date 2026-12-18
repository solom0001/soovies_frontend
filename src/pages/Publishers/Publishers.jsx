import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import PublishersList from "../../components/UtilityComponents/PublishersList";
import Pagination from "../../components/UtilityComponents/Pagination";
import Search from "../../components/UtilityComponents/Search";
import AddPublisher from "../../components/AddPublisher/AddPublisher";

const Publishers = () => {
  const {
    fetchData,
    totalCount,
    setData,
    loading,
    error,
    setPath,
    refreshData,
  } = useOutletContext();

  const [showAddPublisher, setShowAddPublisher] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const search = searchParams.get("search") ?? "";
  const amount = 10;

  useEffect(() => {
    const params = new URLSearchParams({
      amount: amount,
      page: String(page),
    });

    if (search) {
      params.set("search", search);
    }

    setPath(`/publishers?${params.toString()}`);
  }, [page, search, setPath]);

  const totalPages = Math.ceil(totalCount / amount);
  const hasNextPage = page < totalPages;

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Publishers"
          buttonText="+ Add publisher"
          onClick={() => setShowAddPublisher(true)}
        />

        <Search
          table={"publishers"}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />

        {loading ? (
          <p>Loading publishers...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <PublishersList
              fetchData={fetchData}
              onDelete={(deletedId) => {
                setData((prev) =>
                  prev.filter((publisher) => publisher.id !== deletedId),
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

      {showAddPublisher && (
        <AddPublisher
          onClose={() => setShowAddPublisher(false)}
          onSuccess={refreshData}
        />
      )}
    </>
  );
};

export default Publishers;
