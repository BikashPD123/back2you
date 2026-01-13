import { ITEM_STATUS, USER_ROLES } from '../constants';


export const STATUS_PERMISSIONS = {
  // Reporter (person who reported the item)
  [USER_ROLES.REPORTER]: {
    canUpdateStatus: [ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
    canDelete: true,
    canEdit: true
  },
  
  // Finder (person who found the item - if different from reporter)
  [USER_ROLES.FINDER]: {
    canUpdateStatus: [ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
    canDelete: false,
    canEdit: false
  },
  
  // Admin (platform admin)
  [USER_ROLES.ADMIN]: {
    canUpdateStatus: [ITEM_STATUS.FOUND, ITEM_STATUS.LOST, ITEM_STATUS.VERIFYING, ITEM_STATUS.RETURNED],
    canDelete: true,
    canEdit: true
  },
  
  // Viewer (regular user)
  [USER_ROLES.VIEWER]: {
    canUpdateStatus: [],
    canDelete: false,
    canEdit: false
  }
};


export const getUserRoleForItem = (currentUser, item) => {
  // In real app, this would come from backend authentication
  const userEmail = currentUser?.email || currentUser;
  
  if (currentUser?.role === 'admin') return USER_ROLES.ADMIN;
  if (item.reportedBy === userEmail) return USER_ROLES.REPORTER;
  if (item.foundBy === userEmail) return USER_ROLES.FINDER;
  
  return USER_ROLES.VIEWER;
};

export const canUpdateStatus = (currentUser, item, newStatus) => {
  const userRole = getUserRoleForItem(currentUser, item);
  const allowedStatuses = STATUS_PERMISSIONS[userRole]?.canUpdateStatus || [];
  
  return allowedStatuses.includes(newStatus);
};

export const getAvailableStatusUpdates = (currentUser, item) => {
  const userRole = getUserRoleForItem(currentUser, item);
  const allowedStatuses = STATUS_PERMISSIONS[userRole]?.canUpdateStatus || [];
  
  const statusConfig = {
    [ITEM_STATUS.FOUND]: { label: 'Mark as Found', className: 'btn-found' },
    [ITEM_STATUS.LOST]: { label: 'Mark as Lost', className: 'btn-lost' },
    [ITEM_STATUS.VERIFYING]: { label: 'Mark as Verifying', className: 'btn-verifying' },
    [ITEM_STATUS.RETURNED]: { label: 'Mark as Returned', className: 'btn-returned' }
  };
  
  return allowedStatuses.map(status => ({
    status,
    ...statusConfig[status]
  }));
};