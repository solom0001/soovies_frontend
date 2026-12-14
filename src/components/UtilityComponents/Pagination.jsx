const Pagination = ({ page, setSearchParams, hasNextPage }) => {
  const changePage = (newPage) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", String(newPage));
      return params;
    });
  };

  return (
    <div className="flex items-center justify-center gap-4 py-4">
      {/* Previous */}
      <button
        onClick={() => changePage(page - 1)}
        disabled={page <= 1}
        className="px-3 py-2 text-sm rounded-md hover:bg-white/5
        transition-colors cursor-pointer disabled:opacity-30
        disabled:cursor-not-allowed disabled:hover:bg-transparent"
      >
        &lt; Previous
      </button>

      {/* Page numbers */}
      <div className="flex items-center gap-2">
        {page > 1 && (
          <button
            className="w-10 h-10 rounded-md hover:bg-white/5
            transition-colors cursor-pointer"
            onClick={() => changePage(page - 1)}
          >
            {page - 1}
          </button>
        )}

        <span
          className="flex items-center justify-center w-10 h-10
          rounded-md bg-[#301619] text-(--accent) font-semibold"
        >
          {page}
        </span>

        {hasNextPage && (
          <button
            className="w-10 h-10 rounded-md hover:bg-white/5
            transition-colors cursor-pointer"
            onClick={() => changePage(page + 1)}
          >
            {page + 1}
          </button>
        )}
      </div>

      {/* Next */}
      <button
        onClick={() => changePage(page + 1)}
        disabled={!hasNextPage}
        className="px-3 py-2 text-sm rounded-md hover:bg-white/5
        transition-colors cursor-pointer disabled:opacity-30
        disabled:cursor-not-allowed disabled:hover:bg-transparent"
      >
        Next &gt;
      </button>
    </div>
  );
};

export default Pagination;
