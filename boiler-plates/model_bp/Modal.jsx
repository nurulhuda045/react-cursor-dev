import React from 'react';
import PropTypes from 'prop-types';
import { XMarkIcon } from '@heroicons/react/24/outline';
import './Modal.css';

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  onOk,
  onCancel,
  okText = 'Ok',
  cancelText = 'Cancel',
  showOverlay = false,
  className = '',
}) => {
  if (!isOpen) return null;

  return (
    <div className={`modal-container ${showOverlay ? 'modal-overlay' : ''}`}>
      <div className={`modal-content ${className}`}>
        <div className="modal-header">
            <div className="modal-header-left">
                <h2 className="modal-title">{title}</h2>
                {subtitle && <p className="modal-subtitle">{subtitle}</p>}
            </div>
            <div className="modal-header-right">
                <button className="modal-close" onClick={onClose}>
                    <XMarkIcon className="modal-close-icon" />
                </button>
            </div>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <div className="modal-footer">
          <button 
            className="modal-button modal-button-cancel" 
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button 
            className="modal-button modal-button-ok" 
            onClick={onOk}
          >
            {okText}
          </button>
        </div>
      </div>
    </div>
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  children: PropTypes.node,
  onOk: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  okText: PropTypes.string,
  cancelText: PropTypes.string,
  showOverlay: PropTypes.bool,
  className: PropTypes.string,
};

export default Modal; 