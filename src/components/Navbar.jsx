import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showWishlistMenu, setShowWishlistMenu] = useState(false);
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const { wishlist, wishlistCount, toggleWishlist } = useWishlist();
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActiveLink = (path) => location.pathname === path;
  const getActiveStyles = (isActive) =>
    isActive ? 'text-pink-500 font-semibold' : 'text-indigo-900 hover:text-pink-500';

  return (
    <nav className="bg-white shadow-lg border-b border-indigo-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center text-3xl font-extrabold bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent"
        >
          <img src="/src/assets/image/homepage/logo.png" alt="Logo" width={60} height={60} />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {[{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name: 'About', path: '/about' }, { name: 'Contact', path: '/contact' }].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative font-medium transition-all duration-300 group ${getActiveStyles(isActiveLink(item.path))}`}
            >
              {item.name}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-pink-500 transition-all duration-300 ${
                  isActiveLink(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              ></span>
            </Link>
          ))}

          {/* Wishlist */}
          <div className="relative">
            <button
              onClick={() => setShowWishlistMenu(!showWishlistMenu)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:shadow-md transform hover:scale-105 ${
                isActiveLink('/wishlist')
                  ? 'bg-pink-100 text-pink-600'
                  : 'text-indigo-900 bg-pink-100 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              ❤️ Wishlist
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {showWishlistMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-indigo-100 rounded-lg shadow-xl overflow-hidden animate-fadeIn z-50">
                <div className="p-4 border-b border-indigo-100 bg-indigo-50">
                  <h3 className="font-semibold text-indigo-900">My Wishlist ({wishlistCount})</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {wishlist.length > 0 ? (
                    wishlist.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-indigo-50 border-b border-indigo-100 last:border-0">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-indigo-900 truncate">{item.name}</p>
                          <p className="text-sm text-pink-500 font-semibold">${item.price}</p>
                        </div>
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="text-pink-500 hover:text-pink-700 transition-colors duration-200"
                        >
                          ❌
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-blue-800">
                      <div className="text-2xl mb-2 text-pink-500">❤️</div>
                      <p className="text-sm">No items in wishlist</p>
                    </div>
                  )}
                </div>
                {wishlist.length > 0 && (
                  <div className="p-3 border-t border-indigo-100">
                    <Link
                      to="/wishlist"
                      onClick={() => setShowWishlistMenu(false)}
                      className="block w-full text-center bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition-colors duration-300"
                    >
                      View All Wishlist
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link
            to="/cart"
            className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:shadow-md transform hover:scale-105 font-semibold ${
              isActiveLink('/cart') ? 'bg-indigo-900 text-white' : 'bg-indigo-900 text-white hover:bg-indigo-800'
            }`}
          >
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Profile/Login */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 focus:outline-none"
              >
                <img
                  src={user.avatar || "https://img.freepik.com/free-photo/portrait-young-smiling-man_171337-11976.jpg?semt=ais_hybrid&w=740&q=80"}
                  alt="User avatar"
                  className="w-9 h-9 rounded-full border-2 border-indigo-900"
                />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-48 bg-white border border-indigo-100 rounded-lg shadow-lg overflow-hidden animate-fadeIn z-50">
                  <Link
                    to="/profile"
                    onClick={() => setShowProfileMenu(false)}
                    className="block px-4 py-2 hover:bg-indigo-50 text-indigo-900 transition-colors"
                  >
                    👤 My Profile
                  </Link>
                  <Link
                    to="/history"
                    onClick={() => setShowProfileMenu(false)}
                    className="block px-4 py-2 hover:bg-indigo-50 text-indigo-900 transition-colors"
                  >
                    📜 Order History
                  </Link>
                  <hr className="border-indigo-100" />
                  <button
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-pink-500 hover:bg-pink-50 transition-colors"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className={`font-medium ${getActiveStyles(isActiveLink('/login'))}`}>
              Login
            </Link>
          )}
        </div>

        <div className="flex items-center md:hidden gap-4">
  {/* Wishlist icon */}
  <Link
    to="/wishlist"
    className="relative text-pink-500 text-2xl hover:text-pink-600"
  >
    ❤️
    {wishlistCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-pulse">
        {wishlistCount}
      </span>
    )}
  </Link>

  {/* Cart icon */}
  <Link
    to="/cart"
    className="relative text-indigo-900 text-2xl hover:text-indigo-700"
  >
    🛒
    {totalItems > 0 && (
      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-pulse">
        {totalItems}
      </span>
    )}
  </Link>

  {/* Hamburger menu button */}
  <button onClick={toggleMenu} className="text-indigo-900 hover:text-pink-500">
    {isOpen ? (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ) : (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    )}
  </button>
</div>

        
      </div>

      {isOpen && (
  <div className="md:hidden bg-white border-t border-indigo-100 shadow-lg">
    <div className="flex flex-col space-y-1 p-4">
      {[{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name: 'About', path: '/about' }, { name: 'Contact', path: '/contact' }].map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={() => setIsOpen(false)}
          className={`block px-3 py-2 rounded ${getActiveStyles(isActiveLink(item.path))}`}
        >
          {item.name}
        </Link>
      ))}

      {/* Profile/Login */}
      {user ? (
        <>
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded text-indigo-900 hover:bg-indigo-50"
          >
            👤 My Profile
          </Link>
          <Link
            to="/history"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded text-indigo-900 hover:bg-indigo-50"
          >
            📜 Order History
          </Link>
          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded text-pink-500 hover:bg-pink-50"
          >
            🚪 Logout
          </button>
        </>
      ) : (
        <Link
          to="/login"
          onClick={() => setIsOpen(false)}
          className="block px-3 py-2 rounded text-indigo-900 hover:text-pink-500"
        >
          Login
        </Link>
      )}
    </div>
  </div>
)}

    </nav>
  );
}
