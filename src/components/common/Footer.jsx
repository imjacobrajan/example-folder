import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes/routes';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">E-Commerce</h3>
            <p className="text-gray-400 text-sm">
              Your one-stop shop for all your needs.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to={ROUTES.HOME} className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to={ROUTES.PRODUCTS} className="text-gray-400 hover:text-white">Products</Link></li>
              <li><Link to={ROUTES.CART} className="text-gray-400 hover:text-white">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to={ROUTES.LOGIN} className="text-gray-400 hover:text-white">Login</Link></li>
              <li><Link to={ROUTES.REGISTER} className="text-gray-400 hover:text-white">Register</Link></li>
              <li><Link to={ROUTES.ORDERS} className="text-gray-400 hover:text-white">Orders</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 text-sm">
              Email: support@ecommerce.com<br />
              Phone: +1 234 567 8900
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} E-Commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

