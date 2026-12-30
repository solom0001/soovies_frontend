import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/UtilityComponents/PageHeader/PageHeader";
import UsersList from "../../components/UsersComponents/UsersList";
import Pagination from "../../components/UtilityComponents/Pagination";
import Search from "../../components/UtilityComponents/Search";
import AddUser from "../../components/UsersComponents/AddUser";

const Users = () => {
  const { fetchData, setData, loading, error, setPath, refreshData } =
    useOutletContext();

  const [showAddUser, setShowAddUser] = useState(false);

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

    setPath(`/users?${params.toString()}`);
  }, [search, sort, order, setPath]);

  const totalPages = Math.ceil(fetchData.length / amount);
  const hasNextPage = page < totalPages;

  const displayedItems = fetchData.slice((page - 1) * amount, page * amount);

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Users"
          buttonText="+ Add user"
          onClick={() => setShowAddUser(true)}
        />
        <div className="flex justify-between">
          <Search
            table={"users"}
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
          <p>Loading users...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <UsersList
            fetchData={displayedItems}
            setSort={setSort}
            sort={sort}
            setOrder={setOrder}
            order={order}
            onDelete={(deletedId) => {
              setData((prev) => prev.filter((user) => user.id !== deletedId));
              refreshData();
            }}
          />
        )}
      </div>

      {showAddUser && (
        <AddUser
          onClose={() => setShowAddUser(false)}
          onSuccess={refreshData}
        />
      )}
    </>
  );
};

export default Users;
