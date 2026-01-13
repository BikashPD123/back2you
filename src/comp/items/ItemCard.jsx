import React from 'react';
import { sanitizeItem, getSafeStatus, getSafeCategory, handleImageError, formatDate } from '../../utils';

export const ItemCard = React.memo(({ item, onClick }) => {
  const safeItem = sanitizeItem(item);
  const statusBadge = getSafeStatus(safeItem.status);
  const categoryConfig = getSafeCategory(safeItem.category);

  // 👇 Create a safe CSS class name from category
  const getSafeCategoryClass = (category) => {
    return category.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div
      className="item-card"
      onClick={() => onClick(safeItem)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        // 👇 Add keyboard accessibility
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(safeItem);
        }
      }}
    >
      <div className="item-image">
        <img
          src={safeItem.imageUrl}
          alt={safeItem.title}
          loading="lazy"
          onError={handleImageError}
        />
        {/* 👇 Use the safe category class */}
        <div className={`category-badge category-${getSafeCategoryClass(safeItem.category)}`}>
          {safeItem.category}
        </div>
      </div>

      <div className="item-content">
        <h3>{safeItem.title}</h3>
        <p className="item-description">{safeItem.description}</p>

        <div className="item-meta">
          <span>📍 {safeItem.location}</span>
          <span>📅 {formatDate(safeItem.dateFound)}</span>
        </div>

        <div className="item-status">
          <span className={`status-badge ${statusBadge.className}`}>
            {statusBadge.label}
          </span>
        </div>
      </div>
    </div>
  );
});