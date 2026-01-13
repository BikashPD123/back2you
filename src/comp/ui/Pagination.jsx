import React from 'react';

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  onNext,
  onPrev,
  hasNext,
  hasPrev
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination" role="navigation" aria-label="Pagination">
      <button
        className="pagination__btn"
        onClick={onPrev}
        disabled={!hasPrev}
        aria-label="Previous page"
      >
        Previous
      </button>
      
      <span className="pagination__info">
        Page {currentPage} of {totalPages}
      </span>
      
      <button
        className="pagination__btn"
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Next page"
      >
        Next
      </button>
    </div>
  );
};