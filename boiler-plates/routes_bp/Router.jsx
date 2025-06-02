import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Lazy load components
const UserRegistrationPage = lazy(() => import('../page_bp/user/UserRegistrationPage'));
const ProductsPage = lazy(() => import('../page_bp/products/ProductsPage'));
const Cart = lazy(() => import('../page_bp/cart/Cart'));

// Loading component
const Loading = () => <div>Loading...</div>;

const Router = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/register" element={<UserRegistrationPage />} />

        {/* Protected Routes */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Router; 