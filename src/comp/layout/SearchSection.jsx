import React from 'react';
import { CATEGORIES } from '../../constants';

export const SearchSection = ({ 
  searchTerm, 
  selectedCategory, 
  onSearchChange, 
  onCategoryChange 
}) => {
  return (
    <section className="search-section">
      <div className="search-container">
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search items by name, description, or location..."
            value={searchTerm}
            onChange={onSearchChange}
            className="search-input"
            aria-label="Search items"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <select
          value={selectedCategory}
          onChange={onCategoryChange}
          className="category-filter" // Changed from category-select to category-filter
          aria-label="Filter by category"
        >
          {CATEGORIES.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
};