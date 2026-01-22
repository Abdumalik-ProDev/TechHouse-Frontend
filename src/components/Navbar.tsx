import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-xl font-semibold tracking-tight text-gray-900">

              Tech House
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              to="/shop"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300">

              Shop
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300">

              About
            </Link>
            <Link
              to="/support"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300">

              Support
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('/search')}
              aria-label="Search"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-300">

              <Search className="w-5 h-5" />
            </button>

            {isAuthenticated ?
            <>
                <Link
                to="/profile"
                aria-label="Profile"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-300">

                  <User className="w-5 h-5" />
                </Link>
                <button
                onClick={handleAuthAction}
                aria-label="Logout"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-300">

                  <LogOut className="w-5 h-5" />
                </button>
              </> :

            <button
              onClick={handleAuthAction}
              aria-label="Login"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-300">

                <User className="w-5 h-5" />
              </button>
            }

            <Link
              to="/cart"
              aria-label="Cart"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-300 relative">

              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 &&
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              }
            </Link>
            <button
              className="md:hidden text-gray-600 hover:text-gray-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4">
          <Link
          to="/shop"
          className="block text-base font-medium text-gray-600 hover:text-gray-900"
          onClick={() => setIsMobileMenuOpen(false)}>

            Shop
          </Link>
          <Link
          to="/about"
          className="block text-base font-medium text-gray-600 hover:text-gray-900"
          onClick={() => setIsMobileMenuOpen(false)}>

            About
          </Link>
          <Link
          to="/support"
          className="block text-base font-medium text-gray-600 hover:text-gray-900"
          onClick={() => setIsMobileMenuOpen(false)}>

            Support
          </Link>
          {isAuthenticated ?
        <>
              <Link
            to="/profile"
            className="block text-base font-medium text-gray-600 hover:text-gray-900"
            onClick={() => setIsMobileMenuOpen(false)}>

                Profile
              </Link>
              <button
            onClick={() => {
              handleAuthAction();
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left text-base font-medium text-gray-600 hover:text-gray-900">

                Logout
              </button>
            </> :

        <button
          onClick={() => {
            handleAuthAction();
            setIsMobileMenuOpen(false);
          }}
          className="block w-full text-left text-base font-medium text-gray-600 hover:text-gray-900">

              Login
            </button>
        }
        </div>
      }
    </nav>);

}