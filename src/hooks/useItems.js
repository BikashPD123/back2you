
// CORE 



import { useState, useCallback, useEffect } from 'react';

const ITEM_STATUS = {
  FOUND: 'found',
  LOST: 'lost',
  VERIFYING: 'verifying',
  RETURNED: 'returned'
};

const USER_ROLES = {
  REPORTER: 'reporter',
  FINDER: 'finder',
  ADMIN: 'admin',
  VIEWER: 'viewer'
};


const STATUS_PERMISSIONS = {
  [USER_ROLES.REPORTER]: [
    ITEM_STATUS.FOUND, 
    ITEM_STATUS.LOST, 
    ITEM_STATUS.VERIFYING, 
    ITEM_STATUS.RETURNED
  ],
  [USER_ROLES.FINDER]: [
    ITEM_STATUS.FOUND, 
    ITEM_STATUS.LOST, 
    ITEM_STATUS.VERIFYING, 
    ITEM_STATUS.RETURNED
  ],
  [USER_ROLES.ADMIN]: [
    ITEM_STATUS.FOUND, 
    ITEM_STATUS.LOST, 
    ITEM_STATUS.VERIFYING, 
    ITEM_STATUS.RETURNED
  ],
  [USER_ROLES.VIEWER]: []
};


const getUserRoleForItem = (currentUser, item) => {
  const userEmail = currentUser?.email || currentUser;
  
  console.log('🔐🔐🔐 DETAILED PERMISSION DEBUG 🔐🔐🔐');
  console.log('USER:', {
    email: userEmail,
    role: currentUser?.role
  });
  console.log('ITEM:', {
    id: item.id,
    title: item.title,
    reportedBy: item.reportedBy,
    foundBy: item.foundBy
  });

  if (currentUser?.role === 'admin') {
    console.log('✅ ADMIN ACCESS GRANTED');
    return USER_ROLES.ADMIN;
  }
  if (item.reportedBy === userEmail) {
    console.log('✅ REPORTER ACCESS GRANTED');
    return USER_ROLES.REPORTER;
  }
  if (item.foundBy === userEmail) {
    console.log('✅ FINDER ACCESS GRANTED');
    return USER_ROLES.FINDER;
  }
  
  console.log('❌ NO PERMISSION - VIEWER ROLE');
  return USER_ROLES.VIEWER;
};

// 👇 ADD THIS MISSING FUNCTION
const canUpdateStatus = (currentUser, item, newStatus) => {
  const userRole = getUserRoleForItem(currentUser, item);
  const allowedStatuses = STATUS_PERMISSIONS[userRole] || [];
  
  console.log('🔐 CAN UPDATE STATUS - DETAILED:', {
    userRole,
    allowedStatuses,
    newStatus,
    canUpdate: allowedStatuses.includes(newStatus),
    userEmail: currentUser?.email,
    itemReportedBy: item.reportedBy,
    itemFoundBy: item.foundBy
  });
  
  return allowedStatuses.includes(newStatus);
};

// 👇 YOUR DUMMY ITEMS
const originalMockItems = [
  {
    id: '1',
    title: 'Black Wallet',
    description: 'Found near the main entrance. Contains ID cards and some cash.',
    category: 'Accessories',
    location: 'Singtam, Ranpo stand',
    dateFound: '2024-01-15',
    imageUrl: "https://i.pinimg.com/1200x/42/d4/d3/42d4d3d9aa85dee21eaec9692334418b.jpg",
    contactInfo: 'security@campus.edu',
    status: 'found',
    reportedBy: 'admin@campus.edu', 
    foundBy: 'security@campus.edu', 
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2', 
    title: 'MacBook Pro Black',
    description: 'MacBook Pro found in library study room.',
    category: 'Electronics',
    location: 'Msu Library, Study Room, Topa',
    dateFound: '2025-01-14',
    imageUrl: "https://i.pinimg.com/736x/34/50/3d/34503d9d29c228ba30cf8c0c59425f45.jpg",
    contactInfo: 'Adarshan.24.edu.in',
    status: 'verifying',
    reportedBy: 'adarshan',
    foundBy: 'adarshan@campus.edu',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-15T09:15:00Z'
  },
  {
    id: '3',
    title: 'G shock Watch',
    description: 'Brand new G shock watch.',
    category: 'Jewellery',
    location: 'Ashok machinery, Sangkhola',
    dateFound: '2024-01-13',
    imageUrl: "https://i.pinimg.com/1200x/e9/3b/66/e93b6615a9ba478a6c0bd341724b625b.jpg",
    contactInfo: 'cafeteria@campus.edu',
    status: 'returned',
    reportedBy: 'cafeteria@campus.edu',
    foundBy: 'cafeteria@campus.edu',
    createdAt: '2024-01-13T16:45:00Z',
    updatedAt: '2024-01-13T16:45:00Z'
  },
  {
    id: '4',
    title: 'Student ID Card',
    description: 'Student ID card found near parking lot.',
    category: 'Documents',
    location: 'Parking Lot Daragaon stand',
    dateFound: '2024-01-12',
    imageUrl: "https://i.pinimg.com/736x/4f/97/c3/4f97c3436f3b96477fb82793b2f60b06.jpg",
    contactInfo: 'security@campus.edu',
    status: 'returned',
    reportedBy: 'security@campus.edu',
    foundBy: 'security@campus.edu',
    createdAt: '2024-01-12T08:15:00Z',
    updatedAt: '2024-01-12T08:15:00Z'
  },
  {
    id: '5',
    title: 'ATM Card',
    description: 'YThis ATM card is still valid.',
    category: 'Critical',
    location: 'Singtam HDF Bank ATM',
    dateFound: '2024-01-11',
    imageUrl: "https://i.pinimg.com/736x/28/49/d7/2849d78a7ce2f96023d05867290275f7.jpg",
    contactInfo: 'lost-found@campus.edu',
    status: 'found',
    reportedBy: 'lost-found@campus.edu',
    foundBy: 'lost-found@campus.edu',
    createdAt: '2024-01-11T19:30:00Z',
    updatedAt: '2024-01-11T19:30:00Z'
  },
  {
    id: '6',
    title: 'Wireless Headphones',
    description: 'Sony wireless headphones in black case.',
    category: 'Electronics',
    location: 'Gymnasium',
    dateFound: '2024-01-10',
    imageUrl: "https://i.pinimg.com/736x/c3/a2/fe/c3a2fe06a864469e4d7e55c046191adb.jpg",
    contactInfo: 'gym@campus.edu',
    status: 'lost',
    reportedBy: 'gym@campus.edu',
    foundBy: 'gym@campus.edu',
    createdAt: '2024-01-10T14:20:00Z',
    updatedAt: '2024-01-10T14:20:00Z'
  }
];

export const useItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 👇 ADDED: Auto-load items when hook initializes
  useEffect(() => {
    console.log('🔄 useItems hook initialized, loading items...');
    fetchItems();
  }, []); // Empty dependency array means run once on mount

  const fetchItems = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('📥 Fetching items from useItems hook...');
      await new Promise(resolve => setTimeout(resolve, 500));
      setItems(originalMockItems);
      console.log('✅ Items loaded successfully:', originalMockItems.length, 'items');
    } catch (err) {
      setError(err.message);
      console.error('❌ Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addItem = useCallback(async (newItem, currentUser) => {
    try {
      console.log('➕ Adding new item:', newItem.title);
      const itemWithId = {
        ...newItem,
        id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        reportedBy: currentUser?.email || currentUser, // Track creator
        foundBy: newItem.foundBy || currentUser?.email || currentUser, // Track finder
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setItems(prev => [itemWithId, ...prev]);
      console.log('✅ Item added successfully');
      return itemWithId;
    } catch (err) {
      console.error('❌ Error adding item:', err);
      throw new Error('Failed to add item');
    }
  }, []);

  // 🔐 SECURE STATUS UPDATE - Only reporter/finder/admin can change status
  const updateItemStatus = useCallback(async (itemId, newStatus, currentUser) => {
    try {
      console.log('🔄 UPDATE STATUS CALLED:', { itemId, newStatus, currentUser });
      
      // Find the item first
      const itemToUpdate = items.find(item => item.id === itemId);
      
      if (!itemToUpdate) {
        throw new Error('Item not found');
      }

      console.log('🔐 DETAILED PERMISSION DEBUG:');
      console.log('Current User:', {
        email: currentUser?.email,
        role: currentUser?.role
      });
      console.log('Item:', {
        id: itemToUpdate.id,
        title: itemToUpdate.title,
        reportedBy: itemToUpdate.reportedBy,
        foundBy: itemToUpdate.foundBy,
        currentStatus: itemToUpdate.status
      });
      console.log('Requested Status:', newStatus);

      // 🛡️ PERMISSION CHECK: Only allow if user is reporter, finder, or admin
      if (!canUpdateStatus(currentUser, itemToUpdate, newStatus)) {
        const userRole = getUserRoleForItem(currentUser, itemToUpdate);
        console.log('❌ PERMISSION DENIED - User cannot update status');
        console.log('User Role:', userRole);
        console.log('Allowed Statuses:', STATUS_PERMISSIONS[userRole]);
        console.log('Requested Status:', newStatus);
        throw new Error('You do not have permission to update this item status. Only the person who reported, found, or an admin can change the status.');
      }

      console.log('✅ PERMISSION GRANTED - Updating status...');

      // ⚡ Update local state
      setItems(prev => prev.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              status: newStatus,
              updatedAt: new Date().toISOString()
            } 
          : item
      ));

      console.log('✅ Status updated successfully');
      return { 
        success: true, 
        message: 'Status updated successfully',
        userRole: getUserRoleForItem(currentUser, itemToUpdate)
      };
      
    } catch (err) {
      console.error('❌ Error updating item status:', err);
      throw new Error(err.message || 'Failed to update item status');
    }
  }, [items]);

  // Get user's permissions for a specific item
  const getUserItemPermissions = useCallback((currentUser, itemId) => {
    const item = items.find(item => item.id === itemId);
    if (!item) return null;

    const userRole = getUserRoleForItem(currentUser, item);
    const allowedStatuses = STATUS_PERMISSIONS[userRole] || [];

    return {
      userRole,
      canUpdateStatus: allowedStatuses.length > 0,
      allowedStatuses,
      canDelete: userRole === USER_ROLES.REPORTER || userRole === USER_ROLES.ADMIN,
      canEdit: userRole === USER_ROLES.REPORTER || userRole === USER_ROLES.ADMIN,
      isOwner: userRole === USER_ROLES.REPORTER
    };
  }, [items]);

  return {
    items,
    loading,
    error,
    fetchItems,
    addItem,
    updateItemStatus,
    getUserItemPermissions,
    ITEM_STATUS, // Export for use in components
    USER_ROLES   // Export for use in components
  };
};