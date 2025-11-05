import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes/routes';
import { useAuth, useCart } from '../../hooks';
import { useUIStore } from '../../stores';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const { toggleMobileMenu, mobileMenuOpen } = useUIStore();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to={ROUTES.HOME} className="text-2xl font-bold text-blue-600">
              E-Commerce
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to={ROUTES.PRODUCTS} className="text-gray-700 hover:text-blue-600">
              Products
            </Link>
            <Link to={ROUTES.CART} className="text-gray-700 hover:text-blue-600 relative">
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <>
                <Link to={ROUTES.ORDERS} className="text-gray-700 hover:text-blue-600">
                  Orders
                </Link>
                <Link to={ROUTES.PROFILE} className="text-gray-700 hover:text-blue-600">
                  {user?.name || 'Profile'}
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-700 hover:text-blue-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to={ROUTES.LOGIN} className="text-gray-700 hover:text-blue-600">
                  Login
                </Link>
                <Link to={ROUTES.REGISTER} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-gray-700"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

