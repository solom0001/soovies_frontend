import { useOutletContext, useSearchParams } from "react-router";
import { useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import UsersList from "../../components/UtilityComponents/UsersList";
import Pagination from "../../components/UtilityComponents/Pagination";

const Users = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  useEffect(() => {
    setPath(`/users?amount=10&page=${page}`);
  }, [page, setPath]);

  const hasNextPage = fetchData.length === 10;

  return (
    <>
      <div className="flex flex-col gap-8">
        <PageHeader title="Users" buttonText="+ Add user" />

        {loading ? (
          <p>Loading users...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <UsersList fetchData={fetchData} />

            <Pagination page={page} setSearchParams={setSearchParams} hasNextPage={hasNextPage} />
          </>
        )}
      </div>
    </>
  );
};

export default Users;
