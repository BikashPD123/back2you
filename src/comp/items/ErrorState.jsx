import React from 'react';

export const ErrorState = ({ onRetry }) => {
  return (
    <div className="error-message">
      <div className="no-items-icon">⚠️</div>
      <h3>Unable to Load Items</h3>
      <p>There was a problem loading the items. Please check your connection and try again.</p>
      <button onClick={onRetry} className="btn-primary">
        Try Again
      </button>
    </div>
  );
};