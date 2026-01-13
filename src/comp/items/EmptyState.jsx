import React from 'react';

export const EmptyState = ({ onClearFilters }) => {
  return (
    <div className="no-items-message">
      <div className="no-items-icon">🔍</div>
      <h3>No Items Found</h3>
      <p>We couldn't find any items matching your search criteria.</p>
      <button onClick={onClearFilters} className="btn-secondary">
        Clear Filters
      </button>
    </div>
  );
};