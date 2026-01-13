// FOR FRONTEND DEV PURPOSES ONLY DONT TOUCH THIS FILE


import React, { useCallback, useEffect } from 'react';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { ITEM_STATUS, USER_ROLES } from '../../constants';

export const ItemDetailModal = React.memo(({ 
  item, 
  onClose, 
  onStatusUpdate, 
  onContact,
  formatDate,
  getStatusBadge,
  isLoggedIn,
  currentUser,
  getUserPermissions
}) => {
  const safeItem = item;
  const statusBadge = getStatusBadge(safeItem.status);
  
  useScrollLock(true);
  const modalRef = useFocusTrap(true);

  // 👇 FIXED: Proper permissions with fallback and correct parameter order
  const permissions = getUserPermissions ? getUserPermissions(safeItem, currentUser) : {
    userRole: USER_ROLES.VIEWER,
    canUpdateStatus: false,
    allowedStatuses: [],  // ✅ ADDED: Empty array as fallback
    canContact: false,
    isOwner: false
  };

  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) onClose();
  }, [onClose]);

  const handleStatusUpdate = (newStatus) => {
    onStatusUpdate(safeItem.id, newStatus, currentUser);
  };

  const handleContactClick = () => {
    onContact(safeItem.id);
  };

  
  const getAvailableStatusUpdates = () => {
    if (!isLoggedIn || !currentUser || !permissions.canUpdateStatus) return [];

    const updates = [];
    
      
    const allowedStatuses = permissions.allowedStatuses || [];
    
    allowedStatuses.forEach(status => {
      switch (status) {
        case ITEM_STATUS.VERIFYING:
          updates.push({ 
            status: ITEM_STATUS.VERIFYING, 
            label: 'Mark as Verifying', 
            className: 'btn-verifying' 
          });
          break;
        case ITEM_STATUS.RETURNED:
          updates.push({ 
            status: ITEM_STATUS.RETURNED, 
            label: 'Mark as Returned', 
            className: 'btn-returned' 
          });
          break;
        case ITEM_STATUS.FOUND:
          updates.push({ 
            status: ITEM_STATUS.FOUND, 
            label: 'Mark as Found', 
            className: 'btn-found' 
          });
          break;
        case ITEM_STATUS.LOST:
          updates.push({ 
            status: ITEM_STATUS.LOST, 
            label: 'Mark as Lost', 
            className: 'btn-lost' 
          });
          break;
        default:
          console.warn('Unknown status:', status);
      }
    });
    
    console.log('🔄 Available updates for user:', updates);
    return updates;
  };

  const availableUpdates = getAvailableStatusUpdates();

  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Debug logging to help identify issues
  useEffect(() => {
    console.log('🔍 ItemDetailModal Debug:', {
      item: safeItem,
      permissions,
      availableUpdates,
      isLoggedIn,
      currentUser: currentUser?.email
    });
  }, [safeItem, permissions, availableUpdates, isLoggedIn, currentUser]);

  return (
    <div className="modal-overlay" onClick={handleBackdropClick} ref={modalRef}>
      <div className="modal-content">
        <button 
          className="modal-close" 
          onClick={onClose} 
          aria-label="Close modal"
        >
          ×
        </button>
        
        <div className="modal-image">
          <img 
            src={safeItem.imageUrl} 
            alt={safeItem.title}
            onError={(e) => {
              e.target.src = '/placeholder-image.jpg';
            }}
          />
        </div>

        <div className="modal-details">
          <h2>{safeItem.title}</h2>
          <p className="modal-description">{safeItem.description}</p>
          
          <div className="modal-meta">
            <div className="modal-meta__item">
              <strong>📍 Location:</strong>
              <span>{safeItem.location}</span>
            </div>
            <div className="modal-meta__item">
              <strong>📅 Date Found:</strong>
              <span>{formatDate(safeItem.dateFound)}</span>
            </div>
            <div className="modal-meta__item">
              <strong>📞 Contact:</strong>
              <span>{safeItem.contactInfo}</span>
            </div>
            <div className="modal-meta__item">
              <strong>🏷️ Status:</strong>
              <span className={`status-badge ${statusBadge.className || ''}`}>
                {statusBadge.label}
              </span>
            </div>
            
            {/* 🔐 Ownership Information */}
            {safeItem.reportedBy && (
              <div className="modal-meta__item">
                <strong>👤 Reported By:</strong>
                <span>{safeItem.reportedBy}</span>
              </div>
            )}
            
            {/* 🔐 User Role Information */}
            {isLoggedIn && (
              <div className="modal-meta__item">
                <strong>🎯 Your Role:</strong>
                <span className={`role-badge role-${permissions.userRole}`}>
                  {permissions.userRole?.toUpperCase() || 'VIEWER'}
                </span>
              </div>
            )}
          </div>

          {/* 🔐 SECURE: Status Update Section */}
          {isLoggedIn && (
            <div className="status-update-section">
              {permissions.canUpdateStatus && availableUpdates.length > 0 ? (
                <>
                  <h4>Update Status (as {permissions.userRole})</h4>
                  <div className="status-update-buttons">
                    {availableUpdates.map(({ status, label, className }) => (
                      <button
                        key={status}
                        className={`status-update-btn ${className || ''}`}
                        onClick={() => handleStatusUpdate(status)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <small className="permission-hint">
                    You can update status because you're the {permissions.userRole}
                  </small>
                </>
              ) : permissions.userRole !== USER_ROLES.VIEWER ? (
                <div className="permission-notice">
                  <p>⚠️ You cannot change the status of this item in its current state.</p>
                  <small>
                    Your role: <strong>{permissions.userRole}</strong> | 
                    Current status: <strong>{safeItem.status}</strong>
                  </small>
                </div>
              ) : (
                <div className="permission-notice">
                  <p>🔒 Only the person who reported or found this item can update its status.</p>
                  <small>Your role: <strong>{permissions.userRole}</strong></small>
                </div>
              )}
            </div>
          )}

          {/* 🔐 Contact Section */}
          <div className="modal-actions">
            {isLoggedIn && permissions.canContact ? (
              <button 
                className="btn btn--primary" 
                onClick={handleContactClick}
              >
                📧 Contact {safeItem.status === ITEM_STATUS.FOUND ? 'Finder' : 'Reporter'}
              </button>
            ) : isLoggedIn ? (
              <button className="btn btn--primary" disabled>
                📧 Contact {safeItem.status === ITEM_STATUS.FOUND ? 'Finder' : 'Reporter'}
              </button>
            ) : (
              <button className="btn btn--primary" disabled>
                🔐 Login to Contact
              </button>
            )}
            
            <button className="btn btn--secondary" onClick={onClose}>
              Close
            </button>
          </div>

          {/* 🔐 Contact Information */}
          {isLoggedIn && permissions.canContact && (
            <div className="contact-info">
              <p className="contact-notice">
                <small>
                  📧 The {safeItem.status === ITEM_STATUS.FOUND ? 'finder' : 'reporter'} will be notified of your interest at <strong>{currentUser?.email}</strong>
                </small>
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
});