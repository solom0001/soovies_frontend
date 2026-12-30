import { Link } from "react-router";
import DeleteItem from "../UtilityComponents/DeleteItem.jsx";
import { FaExternalLinkAlt } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";

const PublishersList = ({
  fetchData,
  onDelete,
  setSort,
  sort,
  setOrder,
  order,
}) => {
  const handleSort = (column) => {
    if (sort === column) {
      setOrder(!order);
    } else {
      setSort(column);
      setOrder(false);
    }
  };

  return (
    <div className="w-full bg-(--border)">
      <div
        className="
          grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)] h-[55px] items-center gap-4 border-b border-(--border) font-semibold
          bg-(--border) [&>div]:text-[20px] [&>div]:text-left [&>div]:pl-4"
      >
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("publisher_id")}
        >
          <p>ID</p>
          {sort === "publisher_id" && (
            <IoIosArrowUp className={order ? "rotate-180" : ""} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("publisher_name")}
        >
          <p>Publisher</p>
          {sort === "publisher_name" && (
            <IoIosArrowUp className={order ? "rotate-180" : ""} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("country")}
        >
          <p>Country</p>
          {sort === "country" && (
            <IoIosArrowUp className={order ? "rotate-180" : ""} />
          )}
        </div>

        <div>
          <p>Actions</p>
        </div>
      </div>

      {fetchData.map((e) => (
        <div
          key={e.id}
          className="hover:bg-(--text-h) transition-all duration-150
            grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)] gap-4 h-[55px] items-center
            border-b border-(--border) bg-(--card-bg) text-white [&>p]:text-left [&>p]:pl-4"
        >
          <p>{e.id}</p>

          <Link to={`/publishers/${e.id}`}>
            <div className="flex justify-between pr-12">
              <p className="truncate pl-4 py-3 max-w-[240px] hover:underline">
                {e.Publisher}
              </p>
              <FaExternalLinkAlt className="self-center" />
            </div>
          </Link>

          <p>{e.country}</p>

          <DeleteItem id={e.id} onDelete={onDelete} table="publishers" />
        </div>
      ))}
    </div>
  );
};

export default PublishersList;
