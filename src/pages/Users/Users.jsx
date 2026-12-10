import { useOutletContext, Link } from "react-router";
import { useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";

const Users = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/users");
  }, [setPath]);

  return (
    <>
      <PageHeader title="Users" buttonText="+ Add user" />
      <ul>
        {fetchData.map((user) => (
          <li key={user.id} className="flex flex-row gap-5 justify-center">
            <h3>{user.user_name}</h3>
            <h3>{user.email}</h3>
            <Link to={`/users/${user.id}`}>:se mere</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Users;
