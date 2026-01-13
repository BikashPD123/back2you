import React from 'react';

export const ItemsGridSkeleton = () => {
  return (
    <section className="items-section">
      <h2>Recent Items</h2>
      <div className="items-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="item-card">
            <div className="item-image" style={{ backgroundColor: '#f3f4f6' }}></div>
            <div className="item-content">
              <div style={{ height: '20px', backgroundColor: '#f3f4f6', marginBottom: '10px', borderRadius: '4px' }}></div>
              <div style={{ height: '16px', backgroundColor: '#f3f4f6', marginBottom: '8px', borderRadius: '4px' }}></div>
              <div style={{ height: '16px', backgroundColor: '#f3f4f6', marginBottom: '8px', borderRadius: '4px', width: '70%' }}></div>
              <div style={{ height: '12px', backgroundColor: '#f3f4f6', marginBottom: '8px', borderRadius: '4px', width: '50%' }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};