import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { Heart, Eye, ShoppingCart, Star, TrendingUp, Zap } from "lucide-react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // ✅ Initialize AOS & check wishlist on load
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, offset: 100 });

    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setIsFavorite(stored.some((item) => item.id === product.id));
  }, [product.id]);

  const handleAddToCart = () => {
    if (!user) {
      setShowModal(true);
      return;
    }
    addToCart(product);
  };

  // ✅ Toggle wishlist instantly
  const handleToggleWishlist = () => {
    if (!user) {
      setShowModal(true);
      return;
    }

    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = stored.find((item) => item.id === product.id);

    let updated;
    if (exists) {
      updated = stored.filter((item) => item.id !== product.id);
      setIsFavorite(false);
    } else {
      updated = [...stored, product];
      setIsFavorite(true);
    }

    localStorage.setItem("wishlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  const handleGoToLogin = () => {
    setShowModal(false);
    navigate("/login");
  };

  // Stock status indicator
  const getStockStatus = () => {
    if (product.stock > 0) return { text: "Low Stock", color: "bg-amber-500", textColor: "text-amber-700" };
    return { text: "best for you", color: "bg-green-500", textColor: "text-blue-800" };
  };

  const stockStatus = getStockStatus();

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-indigo-100 relative"
      data-aos="fade-up"
    >
      {/* Stock Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${stockStatus.textColor} bg-white/90 backdrop-blur-sm shadow-sm`}>
          <span className={`w-2 h-2 rounded-full mr-1.5 ${stockStatus.color}`}></span>
          {stockStatus.text}
        </span>
      </div>

      {/* Sale Badge - if on sale */}
      {product.onSale && (
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-pink-500 text-white shadow-sm">
            <Zap size={12} className="mr-1" />
            Sale
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-indigo-50 to-blue-50">
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-blue-200 animate-pulse rounded-2xl"></div>
        )}
        
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } group-hover:scale-105`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Action Icons */}
        <div className="absolute top-12 right-3 flex flex-col gap-2">
          {/* Heart Icon */}
          <button
            onClick={handleToggleWishlist}
            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 transform hover:scale-110 shadow-md ${
              isFavorite 
                ? 'bg-pink-500 text-white' 
                : 'bg-white/90 text-indigo-600 hover:bg-pink-50 hover:text-pink-500'
            }`}
          >
            <Heart
              size={18}
              fill={isFavorite ? "currentColor" : "none"}
              strokeWidth={2}
            />
          </button>

          {/* Eye Icon */}
          <Link
            to={`/product/${product.id}`}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-indigo-600 hover:text-pink-500 transition-all duration-300 transform hover:scale-110 shadow-md"
          >
            <Eye size={18} />
          </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Category */}
        <div className="flex items-center text-xs text-blue-800 mb-2">
          <TrendingUp size={12} className="mr-1" />
          {product.category}
        </div>

        {/* Product Name */}
        <h3 className="text-lg font-semibold text-indigo-900 mb-2 line-clamp-2 group-hover:text-pink-500 transition-colors duration-300">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-3 justify-between">
          <div className="flex text-pink-300 mr-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
              />
            ))}
          </div>
        </div>
        
        {/* Price & Stock */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xl font-bold text-pink-500">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-blue-800 line-through ml-2">${product.originalPrice}</span>
            )}
          </div>
          
          {/* Stock Quantity */}
          <div className="text-md text-green-500">
            {product.stock > 0 ? `${product.stock} left` : 'In Stock'}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`flex-1 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${
              product.stock === 0 
                ? 'bg-indigo-200 text-indigo-500 cursor-not-allowed' 
                : 'bg-indigo-900 text-white hover:bg-pink-600'
            }`}
          > 
            <ShoppingCart size={18} />
            <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onLogin={handleGoToLogin}
      />
    </div>
  );
}

/* ---------------------------
  Modern Login Modal
---------------------------- */
function LoginModal({ open, onClose, onLogin }) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-8 w-full max-w-md transform transition-all duration-300 scale-100 border border-indigo-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 hover:text-pink-500 hover:bg-indigo-200 transition-colors duration-300"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl">🔒</span>
          </div>
          
          <h2 className="text-2xl font-bold text-indigo-900">Login Required</h2>
          
          <p className="text-blue-800">
            Please log in to add items to your shopping cart and favorites.
          </p>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-indigo-100 text-indigo-900 rounded-xl font-medium hover:bg-indigo-200 transition-colors duration-300"
            >
              Cancel
            </button>
            <button
              onClick={onLogin}
              className="flex-1 px-4 py-3 bg-pink-500 text-white rounded-xl font-medium hover:bg-pink-600 transition-colors duration-300"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// Add line-clamp utility if not already in your CSS
const style = document.createElement('style');
style.textContent = `
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;
document.head.appendChild(style);