const Filter = () => {
  return (
    <>
      <select
        className="
        w-[250px] h-[48px] border-[1px] border-[#343434] bg-[#191919] text-[20px] px-2"
        id="genre"
        name="genre"
      >
        <option value="">Filter by Genre</option>
        <option value="1">Action</option>
        <option value="2">Horror</option>
        <option value="3">Paramount Pictures</option>
        <option value="4">20th Century Studios</option>
      </select>
    </>
  );
};

export default Filter;
