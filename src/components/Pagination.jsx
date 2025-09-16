import React from "react";

export default function Pagination({ page, totalResults, onPrev, onNext }) {
  const resultsPerPage = 100; // Open Library returns 100 per page
  const totalPages = Math.ceil(totalResults / resultsPerPage);

  return (
    <div className="pagination-container">
      <button
        className="pagination-button"
        onClick={onPrev}
        disabled={page <= 1}
      >
        ⬅ Prev
      </button>

      <span className="pagination-info">
        Page {page} of {totalPages}
      </span>

      <button
        className="pagination-button"
        onClick={onNext}
        disabled={page >= totalPages}
      >
        Next ➡
      </button>
    </div>
  );
}
