// utilities for item management and sanitization

import { STATUS_CONFIG, ITEM_STATUS, CATEGORY_CONFIG, IMAGE_UPLOAD } from '../constants';

export const normalizeText = (text) => {
  if (!text) return '';
  return String(text).trim().toLowerCase();
};

export const getSafeStatus = (status) => {
  const normalized = normalizeText(status);
  return STATUS_CONFIG[normalized] || STATUS_CONFIG[ITEM_STATUS.FOUND];
};

export const getSafeCategory = (category) => {
  const normalized = String(category || '').trim();
  return CATEGORY_CONFIG[normalized] || { className: 'category-badge--default' };
};

export const sanitizeItem = (item) => {
  if (!item) return null;
  
  
  const sanitized = { ...item }; // Preserve ALL original data including reportedBy, foundBy
  
  // Apply sanitization only where needed
  sanitized.id = sanitized.id || 'unknown';
  sanitized.title = String(sanitized.title || 'Untitled Item').trim().slice(0, 100);
  sanitized.description = String(sanitized.description || 'No description available').trim().slice(0, 200);
  sanitized.category = String(sanitized.category || 'Other').trim();
  sanitized.location = String(sanitized.location || 'Unknown location').trim().slice(0, 50);
  sanitized.dateFound = sanitized.dateFound || new Date().toISOString().split('T')[0];
  sanitized.imageUrl = sanitized.imageUrl || IMAGE_UPLOAD.PLACEHOLDER;
  sanitized.contactInfo = String(sanitized.contactInfo || 'No contact info').trim().slice(0, 50);
  sanitized.status = sanitized.status || ITEM_STATUS.FOUND;
  sanitized.createdAt = sanitized.createdAt || new Date().toISOString();
  sanitized.updatedAt = sanitized.updatedAt || new Date().toISOString();
  
  return sanitized;
};

export const filterItems = (items, searchTerm, selectedCategory) => {
  const normalizedSearch = normalizeText(searchTerm);
  const normalizedCategory = normalizeText(selectedCategory);
  
  return items.filter(item => {
    const safeItem = sanitizeItem(item);
    if (!safeItem) return false;
    
    const matchesSearch = !normalizedSearch || 
      normalizeText(safeItem.title).includes(normalizedSearch) || 
      normalizeText(safeItem.description).includes(normalizedSearch) ||
      normalizeText(safeItem.location).includes(normalizedSearch);
    
    const matchesCategory = normalizedCategory === "all categories" || 
      normalizeText(safeItem.category) === normalizedCategory;
    
    return matchesSearch && matchesCategory;
  });
};

export const formatDate = (dateString) => {
  if (!dateString) return 'Unknown date';
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return 'Invalid date';
  }
};

export const handleImageError = (e) => {
  e.target.src = IMAGE_UPLOAD.PLACEHOLDER;
};

// 👇 ADDED: Email normalization utilities for permission system
export const normalizeEmail = (email) => {
  if (!email) return '';
  
  const normalized = email.toLowerCase().trim();
  
  // If no domain, try to infer it
  if (!normalized.includes('@')) {
    return normalized + '@campus.edu'; // Default domain
  }
  
  return normalized;
};

export const emailsMatch = (email1, email2) => {
  if (!email1 || !email2) return false;
  
  const norm1 = normalizeEmail(email1);
  const norm2 = normalizeEmail(email2);
  
  // Exact match
  if (norm1 === norm2) return true;
  
  // Username match (without domain)
  const username1 = norm1.split('@')[0];
  const username2 = norm2.split('@')[0];
  
  return username1 === username2;
};