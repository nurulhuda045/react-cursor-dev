import React from 'react';
import './Toast.css';

const Toast = ({ message, type = 'success', onClose }) => {
  const getToastClass = () => {
    switch (type) {
      case 'success':
        return 'toast-success';
      case 'error':
        return 'toast-error';
      case 'warning':
        return 'toast-warning';
      default:
        return 'toast-success';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return '✓';
    }
  };

  return (
    <div className={`toast-container ${getToastClass()}`}>
      <div className="toast-content">
        <span className="toast-icon">{getIcon()}</span>
        <p className="toast-message">{message}</p>
        {onClose && (
          <button className="toast-close" onClick={onClose}>
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default Toast; 