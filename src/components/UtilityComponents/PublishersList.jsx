import { Link } from "react-router";
import DeleteItem from "./deleteItem";
import { FaExternalLinkAlt } from "react-icons/fa";

const PublishersList = ({ fetchData, onDelete }) => {
  return (
    <div className="w-full bg-(--border)">
      <div
        className="
      grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)] h-[55px] items-center gap-4 border-b border-(--border) font-semibold
      bg-(--border) [&>p]:text-[20px] [&>p]:text-left [&>p]:pl-4"
      >
        <p>id</p>
        <p>Publisher</p>
        <p>Country</p>
        <p>Actions</p>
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
              <p className="truncate pl-4 py-3 max-w-[240px]">{e.Publisher}</p>
              <FaExternalLinkAlt className=" self-center" />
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
