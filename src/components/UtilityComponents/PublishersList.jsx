import { Link } from "react-router";

const PublishersList = ({ fetchData }) => {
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
      </div>
      {fetchData.map((e) => (
        <Link to={`/publishers/${e.id}`}>
          <div
            className="hover:bg-(--text-h) transition-all duration-150
            grid grid-cols-[200px_1fr_1fr_minmax(0,_1fr)] gap-4 h-[55px] items-center 
          border-b border-(--border) bg-(--card-bg) text-white [&>p]:text-left [&>p]:pl-4"
          >
            <p>{e.id}</p>
            <p className="truncate">{e.Publisher}</p>
            <p>{e.country}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default PublishersList;
