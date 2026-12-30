import { useParams, useOutletContext, useNavigate } from "react-router";
import { useEffect } from "react";
import Button from "../../components/UtilityComponents/Button/Button";
import DeleteItem from "../../components/UtilityComponents/DeleteItem";

const Publisher = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { fetchData, loading, error, setPath, refreshData } =
    useOutletContext();

  useEffect(() => {
    setPath(`/publishers/${id}`);
  }, [id, setPath]);

  const publisher = fetchData.find((publisher) => publisher.id === Number(id));

  if (loading) return <p>Loading publisher...</p>;
  if (error) return <p>{error}</p>;
  if (!publisher) return <p>Publisher not found.</p>;
  if (!publisher.movies) return <p>Loading publisher...</p>;

  return (
    <div className="w-full bg-(--bg) grid grid-cols-auto gap-10">
      <div className="flex flex-col gap-4 ">
        <span className="w-full flex flex-row p-4 justify-between items-center">
          <h1>{publisher.publisher}</h1>

          <span className="flex h-fit gap-4 flex-nowrap">
            <Button variant="secondary">Edit</Button>

            <DeleteItem
              id={publisher.id}
              table="publishers"
              useButton={true}
              onDelete={() => {
                refreshData();
                navigate("/publishers");
              }}
            />
          </span>
        </span>

        <div className="grid grid-cols-1 grid-rows-[1fr_3fr] *:grid gap-5 *:subgrid *:row-span-4 p-8 bg-(--card-bg)">
          <span className="gap-4">
            <h2>Publisher information</h2>
            <ul className="flex flex-col gap-5">
              <li>Company Name: {publisher.publisher}</li>
              <li>Country: {publisher.country}</li>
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
          <p>Movies</p>
          <p>Release Year</p>
          <p>Actions</p>
        </div>

        {publisher.movies.map((movie) => (
          <div
            key={movie.id}
            className="grid grid-cols-3 gap-4 h-[55px] items-center w-full border-b border-(--border) text-(--text)
        bg-(--card-bg) [&>p]:text-[20px] [&>p]:text-center [&>p]:text-left [&>p]:pl-4 "
          >
            <p className="truncate">{movie.movie}</p>
            <p>{movie.release_year}</p>
            <p>Edit</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Publisher;
