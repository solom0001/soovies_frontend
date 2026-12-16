import { useParams, useOutletContext } from "react-router";
import Button from "../../components/Button/Button";

const User = () => {
  const { id } = useParams();
  const { fetchData, loading, error } = useOutletContext();

  if (loading) return <p>Loading user...</p>;
  if (error) return <p>{error}</p>;

  const user = fetchData.find((user) => user.id === Number(id));

  if (!user) {
    return <p>User not found.</p>;
  }

  return (
    <div className="w-full bg-(--bg) grid grid-cols-auto gap-10">
      {/* User information */}
      <div className="flex flex-col gap-4">
        <span className="w-full flex flex-row p-4 justify-between items-center">
          <h1>{user.user_name}</h1>

          <span className="flex h-fit gap-4 flex-nowrap">
            <Button>Edit</Button>
            <Button>Delete</Button>
          </span>
        </span>

        <div className="p-8 bg-(--card-bg)">
          <h2>User information</h2>

          <ul className="flex flex-col gap-5">
            <li>User Name: {user.user_name}</li>
            <li>Email: {user.email}</li>
            <li>Number of Ratings: {user.ratings.length}</li>
          </ul>
        </div>
      </div>

      {/* User ratings */}
      <div>
        <div className="grid grid-cols-3 h-[55px] items-center gap-4 border-b border-(--border) text-(--text) font-semibold bg-(--card-bg)">
          <p>Movies</p>
          <p>Rating</p>
          <p>Actions</p>
        </div>

        {user.ratings.map((rating) => (
          <div
            key={rating.rating_id}
            className="grid grid-cols-3 gap-4 h-[55px] items-center w-full border-b border-(--border) text-(--text) bg-(--card-bg)"
          >
            <p className="truncate pl-4">{rating.movie.movie_name}</p>

            <p className="text-center">{rating.rating}/10</p>

            <p className="text-center">Edit</p>
          </div>
        ))}

        {user.ratings.length === 0 && (
          <p className="p-4 text-(--text)">
            This user hasn't rated any movies yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default User;
