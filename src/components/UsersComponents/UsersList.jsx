import { Link } from "react-router";
import { FaExternalLinkAlt } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";
import DeleteItem from "../UtilityComponents/DeleteItem.jsx";

const UsersList = ({ fetchData, onDelete, setSort, sort, setOrder, order }) => {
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
        className="grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)]
        h-[55px] items-center gap-4 border-b border-(--border)
        font-semibold bg-(--border)
        [&>div]:text-[20px] [&>div]:text-left [&>div]:pl-4"
      >
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("user_id")}
        >
          <p>ID</p>
          {sort === "user_id" && (
            <IoIosArrowUp className={order ? "rotate-180" : ""} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("user_name")}
        >
          <p>User</p>
          {sort === "user_name" && (
            <IoIosArrowUp className={order ? "rotate-180" : ""} />
          )}
        </div>

        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => handleSort("email")}
        >
          <p>Mail</p>
          {sort === "email" && (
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
          grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)]
          gap-4 h-[55px] items-center border-b border-(--border)
          bg-(--card-bg) text-white [&>p]:text-left [&>p]:pl-4"
        >
          <p>{e.id}</p>

          <Link to={`/users/${e.id}`}>
            <div className="flex justify-between px-4">
              <p className="truncate hover:underline">{e.user_name}</p>
              <FaExternalLinkAlt className="self-center" />
            </div>
          </Link>

          <p>{e.email}</p>

          <DeleteItem id={e.id} onDelete={onDelete} table="users" />
        </div>
      ))}
    </div>
  );
};

export default UsersList;
