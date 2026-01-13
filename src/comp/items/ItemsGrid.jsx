import React from 'react';
import { ItemCard } from './ItemCard';
import { ItemsGridSkeleton } from './ItemsGridSkeleton';
import { ErrorState } from './ErrorState';
import { EmptyState } from './EmptyState';
import { usePagination } from '../../hooks/usePagination';

export const ItemsGrid = React.memo(({ 
  items, 
  loading, 
  error, 
  onItemClick, 
  onRetry, 
  onClearFilters 
}) => {
  const {
    currentPage,
    totalPages,
    paginatedItems,
    hasNextPage,
    hasPrevPage,
    nextPage,
    prevPage
  } = usePagination(items);

  // 👇 ADD DEBUG LOGS TO SEE WHAT'S HAPPENING
  console.log('🔍 ItemsGrid State:', {
    itemsCount: items.length,
    loading,
    error: error?.message || error,
    paginatedItemsCount: paginatedItems.length
  });

  // 👇 IMPROVED ERROR HANDLING - Only show error if it's a real error
  if (loading) return <ItemsGridSkeleton />;
  
  // Only show error state if there's a meaningful error AND no items
  if (error && items.length === 0) {
    console.log('❌ Showing ErrorState due to error:', error);
    return <ErrorState onRetry={onRetry} />;
  }
  
  if (items.length === 0) return <EmptyState onClearFilters={onClearFilters} />;

  // 👇 If there's an error but we have items, show items with a warning
  return (
    <section className="items-section" aria-labelledby="recent-items-heading">
      <h2 id="recent-items-heading">Recent Items</h2>
      
      {/* 👇 SHOW WARNING IF THERE'S AN ERROR BUT ITEMS EXIST */}
      {error && (
        <div className="warning-banner" style={{
          backgroundColor: '#fff3cd',
          border: '1px solid #ffeaa7',
          borderRadius: '4px',
          padding: '12px',
          marginBottom: '16px',
          color: '#856404'
        }}>
          <strong>Note:</strong> There was an issue loading items, but showing available data.
          <button 
            onClick={onRetry}
            style={{
              marginLeft: '12px',
              padding: '4px 8px',
              backgroundColor: '#f59e0b',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      )}
      
      <div className="items-grid">
        {paginatedItems.map((item) => (
          <ItemCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
      
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination" role="navigation" aria-label="Pagination">
          <button 
            className="pagination__btn"
            onClick={prevPage}
            disabled={!hasPrevPage}
            aria-label="Previous page"
          >
            Previous
          </button>
          
          <span className="pagination__info">
            Page {currentPage} of {totalPages}
          </span>
          
          <button 
            className="pagination__btn"
            onClick={nextPage}
            disabled={!hasNextPage}
            aria-label="Next page"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
});