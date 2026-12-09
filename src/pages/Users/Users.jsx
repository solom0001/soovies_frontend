import { useOutletContext, Link } from "react-router";
import { useEffect } from "react";

const Users = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/users");
  }, [setPath]);


  return (
    <>
      <h2>Users page</h2>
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
