const MoviesList = ({ movies }) => {
  return (
    <div className="w-full bg-[#252525]">
      <div
        className="
      grid grid-cols-6 h-[55px] items-center gap-4 border-b border-[#252525] text-white font-semibold
      bg-[#252525] [&>p]:text-[20px] [&>p]:text-left [&>p]:pl-4"
      >
        <p>Title</p>
        <p>Publisher</p>
        <p>Year</p>
        <p>Duration</p>
        <p>Rating</p>
        <p>Actions</p>
      </div>

      <div className="grid grid-cols-6 gap-4 h-[55px] items-center border-b border-[#252525] bg-[#191919] text-white [&>p]:text-left [&>p]:pl-4">
        <p>Inception</p>
        <p>Wallmart</p>
        <p>2010</p>
        <p>148 min</p>
        <p>8.5</p>
        <p>Actions</p>
      </div>
    </div>
  );
};

export default MoviesList;
