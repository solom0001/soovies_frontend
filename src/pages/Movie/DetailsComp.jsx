import { useNavigate, useOutletContext } from "react-router";
import Button from "../../components/UtilityComponents/Button/Button";
import DeleteItem from "../../components/UtilityComponents/DeleteItem";

const Details = ({ fetchData }) => {
  const navigate = useNavigate();
  const { refreshData } = useOutletContext();

  const handleDelete = () => {
    refreshData();
    navigate("/");
  };

  return (
    <div className="w-full bg-(--bg) grid grid-cols-auto gap-10">
      <div className="flex flex-col gap-4">
        <span className="w-full flex flex-row p-4 justify-between items-center">
          <h1>{fetchData.Movie}</h1>

          <span className="flex h-fit gap-4 flex-nowrap">
            <Button variant="secondary">Edit</Button>

            <DeleteItem
              id={fetchData.id}
              onDelete={handleDelete}
              table="movies"
              useButton={true}
            />
          </span>
        </span>

        <div className="grid grid-cols-2 grid-rows-[1fr_4fr] *:grid gap-5 *:subgrid *:row-span-4 p-8 bg-(--card-bg)">
          <span className="gap-4">
            <h2>Movie information</h2>

            <ul className="flex flex-col gap-5">
              <li>Release year: {" " + `${fetchData.Release}`}</li>
              <li>Duration: {" " + `${fetchData.Duration} min`}</li>
              <li>Publisher: {" " + `${fetchData.Publisher}`}</li>
            </ul>
          </span>

          <span className="*:row-start-2">
            <ul className="flex flex-col gap-5">
              <li className="flex flex-row flex-nowrap gap-2">
                Genres:
                {fetchData.Genres.map((genre, n) => (
                  <p key={genre}>
                    {`${genre}${n === fetchData.Genres.length - 1 ? "" : ","}`}
                  </p>
                ))}
              </li>

              <li>{`Average rating: ${fetchData.Rating}/10`}</li>
            </ul>
          </span>
        </div>
      </div>

      <div>
        <div
          className="
            grid grid-cols-3 h-[55px] items-center gap-4
            border-b border-(--border) text-(--text)
            font-semibold bg-(--card-bg)
            [&>p]:text-[20px] [&>p]:text-left [&>p]:pl-4
          "
        >
          <p>User</p>
          <p>Rating</p>
          <p>Actions</p>
        </div>
        {fetchData.User_Ratings.map((rating, index) => (
          <div
            key={index}
            className="grid grid-cols-3 gap-4 h-[55px] items-center w-full border-b border-(--border) text-(--text)
      bg-(--card-bg) [&>p]:text-[20px] [&>p]:text-center [&>p]:text-left [&>p]:pl-4 "
          >
            <p className="truncate">{`${rating.user_name}`}</p>
            <p>{rating.rating}</p>
            <p>Edit</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Details;
