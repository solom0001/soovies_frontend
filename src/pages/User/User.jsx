import { useParams } from "react-router";
import { useOutletContext } from "react-router";

const User = () => {
  const { id } = useParams();

  const outletContext = useOutletContext();

  const user = outletContext.fetchData.find((user) => user.id === Number(id));

  if (!user) {
    return <p>user not found.</p>;
  }

  return (
    <>
      <h1>user</h1>
      <h2>user name:{user.user_name}</h2>
      <h2>email:{user.email}</h2>
    </>
  );
};

export default User;
