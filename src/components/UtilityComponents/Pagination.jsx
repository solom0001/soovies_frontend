const Pagination = ({ page, setSearchParams, hasNextPage }) => {
  const changePage = (newPage) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", String(newPage));
      return params;
    });
  };

  return (
    <div className="flex items-center justify-center gap-6">
      {/* Previous */}
      <button
        onClick={() => changePage(page - 1)}
        disabled={page <= 1}
        className="disabled:opacity-30"
      >
        &lt; Previous
      </button>

      {/* Page numbers */}
      <div className="flex gap-3">
        {page > 1 && (
          <button
            className="hover:cursor-pointer hover:text-"
            onClick={() => changePage(page - 1)}
          >
            {page - 1}
          </button>
        )}

        <span className="font-bold text-(--accent) text-[30px]">{page}</span>

        {hasNextPage && (
          <button
            className="hover:cursor-pointer"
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
        className="disabled:opacity-30"
      >
        Next &gt;
      </button>
    </div>
  );
};

export default Pagination;
