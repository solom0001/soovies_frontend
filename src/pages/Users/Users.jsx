import { useOutletContext, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import UsersList from "../../components/UtilityComponents/UsersList";
import Pagination from "../../components/UtilityComponents/Pagination";
import Search from "../../components/UtilityComponents/Search";
import AddUser from "../../components/AddUser/AddUser";

const Users = () => {
  const {
    fetchData,
    totalCount,
    setData,
    loading,
    error,
    setPath,
    refreshData,
  } = useOutletContext();

  const [showAddUser, setShowAddUser] = useState(false);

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

    setPath(`/users?${params.toString()}`);
  }, [page, search, setPath]);

  const totalPages = Math.ceil(totalCount / amount);
  const hasNextPage = page < totalPages;

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Users"
          buttonText="+ Add user"
          onClick={() => setShowAddUser(true)}
        />

        <Search
          table={"users"}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />

        {loading ? (
          <p>Loading users...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <UsersList
              fetchData={fetchData}
              onDelete={(deletedId) => {
                setData((prev) => prev.filter((user) => user.id !== deletedId));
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
