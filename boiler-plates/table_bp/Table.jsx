import React from 'react';
import './Table.css';

export const Table = ({ children, className = '', zebraPattern = false }) => {
  return (
    <div className={`table-container ${className}`}>
      <table className={`table ${zebraPattern ? 'zebra-pattern' : ''}`}>
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className = '' }) => {
  return (
    <thead className={`table-header ${className}`}>
      {children}
    </thead>
  );
};

export const TableHeaderCell = ({ 
  children, 
  className = '', 
  sortable = false,
  onSort,
  sortDirection = null 
}) => {
  const handleClick = () => {
    if (sortable && onSort) {
      onSort();
    }
  };

  return (
    <th 
      className={`table-header-cell ${sortable ? 'sortable' : ''} ${className}`}
      onClick={handleClick}
    >
      <div className="header-content">
        {children}
        {sortable && (
          <span className="sort-indicator">
            {sortDirection === 'asc' && '↑'}
            {sortDirection === 'desc' && '↓'}
            {sortDirection === null && '↑↓'}
          </span>
        )}
      </div>
    </th>
  );
};

export const TableBody = ({ children, className = '' }) => {
  return (
    <tbody className={`table-body ${className}`}>
      {children}
    </tbody>
  );
};

export const TableRow = ({ children, onClick, className = '' }) => {
  return (
    <tr role='button' onClick={onClick} className={`table-row ${className}`}>
      {children}
    </tr>
  );
};

export const TableCell = ({ children, className = '' }) => {
  return (
    <td className={`table-cell ${className}`}>
      {children}
    </td>
  );
}; 