import React from 'react';
import { useNavigate } from 'react-router-dom';
import UserRegistrationForm from '../../registration_form_bp/UserRegistrationForm';
import { useAuth } from '../../context_bp/AuthContext';
import './UserRegistrationPage.css';

/**
 * UserRegistrationPage Component
 * Renders the user registration page with the registration form
 * @returns {JSX.Element} The rendered user registration page
 */
const UserRegistrationPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegistrationSuccess = (userData) => {
    // Simulate successful registration
    login(userData);
    navigate('/products');
  };

  return (
    <div className="user-registration-page">
      <div className="user-registration-page__container">
        <UserRegistrationForm onSuccess={handleRegistrationSuccess} />
      </div>
    </div>
  );
};

export default UserRegistrationPage; 