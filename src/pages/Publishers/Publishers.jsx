import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/UtilityComponents/PageHeader/PageHeader";
import PublishersList from "../../components/PublishersComponents/PublishersList";
import Pagination from "../../components/UtilityComponents/Pagination";
import Search from "../../components/UtilityComponents/Search";
import AddPublisher from "../../components/PublishersComponents/AddPublisher";

const Publishers = () => {
  const { fetchData, setData, loading, error, setPath, refreshData } =
    useOutletContext();

  const [showAddPublisher, setShowAddPublisher] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const [sort, setSort] = useState("");
  const [order, setOrder] = useState(false);

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") ?? "";
  const amount = 10;

  useEffect(() => {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (sort) {
      params.set("sort", sort);
    }

    params.set("order", order ? "ASC" : "DESC");

    setPath(`/publishers?${params.toString()}`);
  }, [search, sort, order, setPath]);

  const totalPages = Math.ceil(fetchData.length / amount);
  const hasNextPage = page < totalPages;

  const displayedItems = fetchData.slice((page - 1) * amount, page * amount);

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Publishers"
          buttonText="+ Add publisher"
          onClick={() => setShowAddPublisher(true)}
        />

        <div className="flex justify-between">
          <Search
            table={"publishers"}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
          />
          <Pagination
            page={page}
            setSearchParams={setSearchParams}
            hasNextPage={hasNextPage}
          />
        </div>

        {loading ? (
          <p>Loading publishers...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <PublishersList
            fetchData={displayedItems}
            setSort={setSort}
            sort={sort}
            setOrder={setOrder}
            order={order}
            onDelete={(deletedId) => {
              setData((prev) =>
                prev.filter((publisher) => publisher.id !== deletedId),
              );
              refreshData();
            }}
          />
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
