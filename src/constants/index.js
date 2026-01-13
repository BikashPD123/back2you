// DEFINES CONSTANTS USED ACROSS THE APPLICATION

export const CATEGORIES = [
  "All Categories",
  "Accessories",
  "Critical",
  "Electronics",
  "Jewellery",
  "Clothing",
  "Documents"
];

export const ITEM_STATUS = {
  FOUND: 'found',
  LOST: 'lost', 
  VERIFYING: 'verifying',
  RETURNED: 'returned'
};

export const USER_ROLES = {
  REPORTER: 'reporter',
  FINDER: 'finder',
  ADMIN: 'admin',
  VIEWER: 'viewer'
};

export const STATUS_PERMISSIONS = {
  [USER_ROLES.REPORTER]: [ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
  [USER_ROLES.FINDER]: [ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
  [USER_ROLES.ADMIN]: [ITEM_STATUS.FOUND, ITEM_STATUS.LOST, ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
  [USER_ROLES.VIEWER]: []
};

export const STATUS_CONFIG = {
  [ITEM_STATUS.FOUND]: { label: 'Found', className: 'found', color: '#10b981' },
  [ITEM_STATUS.LOST]: { label: 'Lost', className: 'lost', color: '#ef4444' },
  [ITEM_STATUS.VERIFYING]: { label: 'Verifying Ownership', className: 'verifying', color: '#f59e0b' },
  [ITEM_STATUS.RETURNED]: { label: 'Returned to Owner', className: 'returned', color: '#3b82f6' }
};

export const CATEGORY_CONFIG = {
  'Accessories': { className: 'category-badge--accessories' },
  'Critical': { className: 'category-badge--critical' },
  'Electronics': { className: 'category-badge--electronics' },
  'Jewellery': { className: 'category-badge--jewellery' },
  'Clothing': { className: 'category-badge--clothing' },
  'Documents': { className: 'category-badge--documents' }
};

export const IMAGE_UPLOAD = {
  PLACEHOLDER: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzljYTNhYiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='
};