import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context_bp/AuthContext';
import './Header.css';

/**
 * Header Component
 * Renders the application header with navigation links based on authentication status
 * @returns {JSX.Element} The rendered header component
 */
const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/register');
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <Link to="/">My Store</Link>
        </div>
        
        <nav className="header__nav">
          {!isAuthenticated() ? (
            <Link to="/register" className="header__nav-link">
              Register
            </Link>
          ) : (
            <>
              <Link to="/products" className="header__nav-link">
                Products
              </Link>
              <Link to="/cart" className="header__nav-link">
                Cart
              </Link>
              <button 
                onClick={handleLogout}
                className="header__nav-button"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header; 