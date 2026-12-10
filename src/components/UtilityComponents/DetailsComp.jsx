import { Link } from "react-router";

const Details = ({ fetchData }) => {
  return (
    <div className="w-full bg-(--bg) grid grid-cols-auto gap-10">
      <div className="flex flex-col gap-4 ">
        <span className="w-full flex p-4 justify-between">
          <h1>{fetchData.Movie}</h1>
          <h3>Buttons</h3>
        </span>
        <div className="grid grid-cols-2 grid-rows-[1fr_4fr] *:grid gap-5 *:subgrid *:row-span-4 p-8 bg-(--card-bg)">
          <span className="gap-4">
            <h2>Movie information</h2>
            <ul className="flex flex-col gap-5">
              <li>Release year:{" " + `${fetchData.Release}`}</li>
              <li>Duration:{" " + `${fetchData.Duration}` + " " + "min"}</li>
              <li>Publisher: {" " + `${fetchData.Publisher}`}</li>
            </ul>
          </span>
          <span className="*:row-start-2">
            <ul className=" flex flex-col gap-5">
              <li>Genres: sci-fi, Drama</li>
              <li>Average rating:9.0/10</li>
            </ul>
          </span>
        </div>
      </div>
      <div>
        <div
          className="
      grid grid-cols-3 h-[55px] items-center gap-4 border-b border-(--border) text-(--text) font-semibold
      bg-(--card-bg) [&>p]:text-[20px] [&>p]:text-left [&>p]:pl-4"
        >
          <p>User</p>
          <p>Rating</p>
          <p>Actions</p>
        </div>
        <div
          className="grid grid-cols-3 gap-4 h-[55px] items-center w-full border-b border-(--border) text-(--text)
      bg-(--card-bg) [&>p]:text-[20px] [&>p]:text-center [&>p]:text-left [&>p]:pl-4 "
        >
          <p className="truncate">User01</p>
          <p>9/10</p>
          <p>Edit</p>
        </div>
      </div>
    </div>
  );
};

export default Details;
