const GenresList = ({ fetchData }) => {
  return (
    <div className="w-full rounded-md overflow-hidden border border-(--border)">
      <div
        className="grid grid-cols-[1fr_200px] h-[45px]
        items-center bg-(--border) font-semibold px-4"
      >
        <p>Genre name</p>
        <p>Actions</p>
      </div>

      {fetchData.map((e) => (
        <div
          key={e.id}
          className="grid grid-cols-[1fr_200px] h-[65px]
          items-center px-4 border-b border-(--border)
          last:border-b-0 bg-(--card-bg)
          hover:bg-(--text-h) transition-all duration-150"
        >
          <p>{e.genre}</p>

          <div className="flex gap-3">
            <button className="hover:underline cursor-pointer">Edit</button>

            <button className="hover:underline cursor-pointer">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GenresList;
