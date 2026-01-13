import React, { useState, useMemo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ErrorBoundary } from "./ui/ErrorBoundary";
import { HeroSection } from "./layout/HeroSection";
import { SearchSection } from "./layout/SearchSection";
import { ItemsGrid } from "./items/ItemsGrid";
import { ItemDetailModal } from "./modals/ItemDetailModal";
import { ReportModal } from "./modals/ReportModal";
import { NotificationContainer } from "./layout/NotificationContainer";
import { useItems } from "../hooks/useItems";
import { useReportForm } from "../hooks/useReportForm";
import { useNotification } from "../hooks/useNotification";
import { useDebounce } from "../hooks/useDebounce";
import { filterItems } from "../utils";
import { ITEM_STATUS, IMAGE_UPLOAD } from "../constants";
import "./Mainpage.css";

const Mainpage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedItem, setSelectedItem] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState(ITEM_STATUS.FOUND);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // 👇 USING useItems HOOK
  const { 
    items, 
    loading, 
    error, 
    fetchItems, 
    addItem, 
    updateItemStatus 
  } = useItems();
  
  const { formData, imageFile, imagePreview, updateFormData, handleImageChange, resetForm } = useReportForm();
  const { notifications, showNotification, removeNotification } = useNotification();

  
  const getUserItemPermissions = useCallback((item, user) => {
    if (!user || !item) {
      return { 
        userRole: 'viewer',
        canEdit: false, 
        canDelete: false, 
        canUpdateStatus: false,
        allowedStatuses: [],  
        canContact: false,
        isOwner: false
      };
    }

    const isReporter = item.reportedBy === user.email;
    const isFinder = item.foundBy === user.email;
    const isAdmin = user.role === 'admin';
    
    let userRole = 'viewer';
    if (isAdmin) userRole = 'admin';
    else if (isReporter) userRole = 'reporter'; 
    else if (isFinder) userRole = 'finder';
    
    
    let allowedStatuses = [];
    if (isReporter || isFinder || isAdmin) {
      // Add your status transition logic here
      // For now, allow common status updates
      allowedStatuses = [
        ITEM_STATUS.VERIFYING, 
        ITEM_STATUS.RETURNED,
        ITEM_STATUS.FOUND,
        ITEM_STATUS.LOST
      ];
    }
    
    return {
      userRole,  // ✅ ADDED
      canEdit: isReporter || isAdmin,
      canDelete: isReporter || isAdmin,
      canUpdateStatus: isReporter || isFinder || isAdmin,
      allowedStatuses,  // ✅ ADDED: This was missing and causing the error
      canContact: !isReporter && !isFinder, // Can contact if not the reporter or finder
      isOwner: isReporter || isFinder
    };
  }, []);

  // 👇 DEBUG: Check if items are loading
  useEffect(() => {
    console.log('🔍 Mainpage State:', {
      itemsCount: items.length,
      loading,
      error,
      isLoggedIn,
      currentUser
    });
  }, [items, loading, error, isLoggedIn, currentUser]);

  // Apply debounce to both search and category
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const debouncedCategory = useDebounce(selectedCategory, 200);

  const filteredItems = useMemo(() => 
    filterItems(items, debouncedSearchTerm, debouncedCategory),
    [items, debouncedSearchTerm, debouncedCategory]
  );

  
  const handleStatusUpdate = useCallback(async (itemId, newStatus, currentUserParam) => {
    console.log('🔄🔄🔄 STATUS UPDATE INITIATED 🔄🔄🔄');
    console.log('Request Details:', { itemId, newStatus, currentUser: currentUserParam });
    
    if (!isLoggedIn || !currentUser) {
      showNotification('Please login to update item status', 'error');
      return;
    }

    try {
      // Use the currentUserParam passed from ItemDetailModal, or fallback to component's currentUser
      const userToCheck = currentUserParam || currentUser;
      console.log('👤 Using user for permission check:', userToCheck);
      
      // 🔍 ENHANCED DEBUG: Find the item and check permissions
      const itemToUpdate = items.find(item => item.id === itemId);
      if (itemToUpdate) {
        console.log('🔍🔍🔍 ITEM PERMISSION ANALYSIS 🔍🔍🔍');
        console.log('Item Details:', {
          id: itemToUpdate.id,
          title: itemToUpdate.title,
          reportedBy: itemToUpdate.reportedBy,
          foundBy: itemToUpdate.foundBy,
          currentStatus: itemToUpdate.status
        });
        console.log('User Details:', {
          email: userToCheck.email,
          role: userToCheck.role
        });
        console.log('Permission Check:', {
          isReporter: itemToUpdate.reportedBy === userToCheck.email,
          isFinder: itemToUpdate.foundBy === userToCheck.email,
          isAdmin: userToCheck.role === 'admin',
          hasPermission: itemToUpdate.reportedBy === userToCheck.email || 
                        itemToUpdate.foundBy === userToCheck.email || 
                        userToCheck.role === 'admin'
        });
      } else {
        console.log('❌ Item not found with id:', itemId);
      }
      
      await updateItemStatus(itemId, newStatus, userToCheck);
      
      // Show appropriate success message
      const statusMessages = {
        [ITEM_STATUS.VERIFYING]: 'Item marked as verifying ownership',
        [ITEM_STATUS.RETURNED]: 'Item marked as returned to owner! 🎉',
        [ITEM_STATUS.FOUND]: 'Item status updated to found',
        [ITEM_STATUS.LOST]: 'Item status updated to lost'
      };
      
      showNotification(statusMessages[newStatus] || 'Status updated successfully', 'success');
      
      // Close modal if item was selected
      if (selectedItem && selectedItem.id === itemId) {
        setSelectedItem(null);
      }
      
    } catch (error) {
      console.error('❌❌❌ STATUS UPDATE FAILED ❌❌❌');
      console.error('Error details:', error);
      showNotification(error.message || 'Failed to update status', 'error');
    }
  }, [isLoggedIn, currentUser, updateItemStatus, showNotification, selectedItem, items]);

  // Search handlers
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleCategoryChange = useCallback((e) => {
    setSelectedCategory(e.target.value);
  }, []);

  const handleItemClick = useCallback((item) => {
    console.log('🖱️ Item clicked:', item.title);
    setSelectedItem(item);
  }, []);

  const handleReportClick = useCallback((type) => {
    console.log('📝 Report button clicked:', type);
    
    if (!isLoggedIn) {
      showNotification('Please login to report items', 'error');
      navigate('/login');
      return;
    }
    setReportType(type);
    setShowReportModal(true);
  }, [isLoggedIn, navigate, showNotification]);

  const handleCloseReportModal = useCallback(() => {
    console.log('📭 Closing report modal');
    setShowReportModal(false);
    resetForm();
  }, [resetForm]);

  const handleFormChange = useCallback((field, value) => {
    updateFormData(field, value);
  }, [updateFormData]);

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    setCurrentUser(null);
    showNotification('Logged out successfully', 'success');
  };

  
  const handleContactFinder = useCallback(async (itemId) => {
    if (!isLoggedIn || !currentUser) {
      showNotification('Please login to contact finders', 'error');
      navigate('/login');
      return;
    }
    
    // Find the item to check permissions
    const item = items.find(item => item.id === itemId);
    if (!item) {
      showNotification('Item not found', 'error');
      return;
    }
    
    // Check if user has permission to contact
    const permissions = getUserItemPermissions(item, currentUser);
    
    if (!permissions.canContact) {
      showNotification('You cannot contact for this item. Only users who are not the reporter or finder can contact.', 'error');
      return;
    }
    
    // Just show contact success without status update
    showNotification(`Contact information has been sent to ${currentUser.email}. The ${item.status === ITEM_STATUS.FOUND ? 'finder' : 'reporter'} will contact you soon.`, 'success');
  }, [isLoggedIn, navigate, showNotification, currentUser, items, getUserItemPermissions]);

  // ✅ FIXED: handleReportSubmit uses proper currentUser
  const handleReportSubmit = useCallback(async (enhancedFormData) => {
    console.log('📤 Form submitted with data:', enhancedFormData);
    
    if (!isLoggedIn || !currentUser) {
      showNotification('Please login to submit reports', 'error');
      return;
    }

    try {
      let imageUrl = IMAGE_UPLOAD.PLACEHOLDER;
      
      if (imageFile) {
        try {
       
          imageUrl = imagePreview || IMAGE_UPLOAD.PLACEHOLDER;
        } catch (uploadError) {
          console.warn('Image upload failed, using placeholder:', uploadError);
          showNotification('Image upload failed. Using placeholder image.', 'warning');
        }
      }

      // Use the enhancedFormData that comes from ReportModal (includes ownership info)
      const finalItem = {
        ...enhancedFormData,
        imageUrl: imageUrl
      };

      console.log('💾 Saving item with user:', { finalItem, currentUser });
     
      await addItem(finalItem, currentUser);
      showNotification(`${reportType === ITEM_STATUS.LOST ? 'Lost' : 'Found'} item reported successfully!`, 'success');
      handleCloseReportModal();
      
    } catch (error) {
      console.error('❌ Report submission failed:', error);
      showNotification(error.message || 'Failed to submit report. Please try again.', 'error');
    }
  }, [imageFile, imagePreview, reportType, addItem, showNotification, handleCloseReportModal, isLoggedIn, currentUser]);

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return 'Invalid date';
    }
  };

  // Status badge function
  const getStatusBadge = (status) => {
    const statusConfig = {
      [ITEM_STATUS.FOUND]: { label: 'Found', className: 'found' },
      [ITEM_STATUS.LOST]: { label: 'Lost', className: 'lost' },
      [ITEM_STATUS.VERIFYING]: { label: 'Verifying Ownership', className: 'verifying' },
      [ITEM_STATUS.RETURNED]: { label: 'Returned to Owner', className: 'returned' }
    };
    
    const config = statusConfig[status] || statusConfig[ITEM_STATUS.FOUND];
    return <span className={`status-badge ${config.className}`}>{config.label}</span>;
  };

  // ✅ FIXED: Load user data properly from localStorage
  const loadUserData = useCallback(() => {
    try {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      const userData = localStorage.getItem('userData');
      const userEmail = localStorage.getItem('userEmail');
      
      console.log('🔐 Loading user data:', { loggedIn, userData, userEmail });
      
      if (loggedIn && userData) {
        // ✅ CHANGED: Parse the full user object from userData
        const parsedUser = JSON.parse(userData);
        setCurrentUser(parsedUser);
        setIsLoggedIn(true);
        console.log('✅ User loaded successfully:', parsedUser);
      } else if (loggedIn && userEmail) {
        // ✅ CHANGED: Fallback - create proper user object with role
        const fallbackUser = {
          email: userEmail,
          role: 'reporter', // Default role
          username: userEmail.split('@')[0] // Generate username from email
        };
        setCurrentUser(fallbackUser);
        setIsLoggedIn(true);
        console.log('🔄 Using fallback user:', fallbackUser);
      } else {
        setCurrentUser(null);
        setIsLoggedIn(false);
        console.log('❌ No user data found');
      }
    } catch (error) {
      console.error('❌ Error loading user data:', error);
      setCurrentUser(null);
      setIsLoggedIn(false);
    }
  }, []);

  // Load items and login status on component mount
  useEffect(() => {
    console.log('🚀 Mainpage mounted, fetching items...');
    
    
    fetchItems();

    // ✅ CHANGED: Load user data properly
    loadUserData();
  }, [fetchItems, loadUserData]);

  // Auto-refresh login status when returning from login
  useEffect(() => {
    const handleFocus = () => {
      console.log('🔄 Window focused, refreshing user data...');
      loadUserData();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [loadUserData]);

  return (
    <ErrorBoundary>
      <div className="mainpage-container">
        <NotificationContainer notifications={notifications} onRemove={removeNotification} />
        
        <HeroSection 
          isLoggedIn={isLoggedIn}
          userEmail={currentUser?.email}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
        
        <section className="action-buttons-section">
          <div className="action-buttons-container">
            <div className="hero-buttons">
              <button 
                className="btn-primary" 
                onClick={() => handleReportClick(ITEM_STATUS.LOST)}
              >
                Report Lost Item
              </button>
              <button 
                className="btn-secondary" 
                onClick={() => handleReportClick(ITEM_STATUS.FOUND)}
              >
                Report Found Item
              </button>
            </div>
          </div>
        </section>
        
        <SearchSection 
          searchTerm={searchTerm} 
          selectedCategory={selectedCategory} 
          onSearchChange={handleSearchChange} 
          onCategoryChange={handleCategoryChange} 
        />
        
        <ItemsGrid 
          items={filteredItems} 
          loading={loading} 
          error={error}
          onItemClick={handleItemClick} 
          onRetry={fetchItems} 
          onClearFilters={() => { 
            setSearchTerm(""); 
            setSelectedCategory("All Categories"); 
          }} 
        />
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p>Made by Adarshan and Bikash</p>
        </div>
      </footer>

      {selectedItem && (
        <ItemDetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)}
          onStatusUpdate={handleStatusUpdate}
          onContact={handleContactFinder}
          formatDate={formatDate}
          getStatusBadge={getStatusBadge}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          getUserPermissions={getUserItemPermissions}
        />
      )}
      
      {showReportModal && (
        <ReportModal 
          reportType={reportType}
          formData={formData}
          imagePreview={imagePreview}
          onClose={handleCloseReportModal}
          onSubmit={handleReportSubmit} 
          onImageChange={handleImageChange}
          onFormChange={handleFormChange}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          getUserPermissions={getUserItemPermissions}
        />
      )}
    </ErrorBoundary>
  );
};

export default Mainpage;