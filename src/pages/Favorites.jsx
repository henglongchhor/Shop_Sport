import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Favorites() {
  const { favorites, removeFromFavorites, clearFavorites, totalFavorites } = useFavorites();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-indigo-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-3xl shadow-2xl border border-indigo-100 p-12 max-w-md mx-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">Authentication Required</h2>
          <p className="text-blue-800 mb-8">
            Please log in to view your favorite products.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="bg-indigo-900 text-white px-8 py-3 rounded-xl hover:bg-indigo-800 transition-colors duration-300 font-semibold transform hover:-translate-y-1"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg border border-indigo-100 mb-6">
            <span className="text-3xl">❤️</span>
            <h1 className="text-4xl md:text-5xl font-black text-indigo-900">
              My Favorites
            </h1>
          </div>
          <p className="text-blue-800 text-lg max-w-2xl mx-auto">
            Your curated collection of loved products
          </p>
        </div>

        {/* Stats and Actions */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl text-pink-500">❤️</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-indigo-900">{totalFavorites}</p>
                <p className="text-blue-800">Favorite Items</p>
              </div>
            </div>
          </div>

          {favorites.length > 0 && (
            <button
              onClick={clearFavorites}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl hover:bg-pink-600 transition-colors duration-300 font-semibold flex items-center gap-2 transform hover:-translate-y-1"
            >
              <span>🗑️</span>
              Clear All Favorites
            </button>
          )}
        </div>

        {/* Favorites Grid */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-100 group"
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Remove from Favorites Button */}
                  <button
                    onClick={() => removeFromFavorites(product.id)}
                    className="absolute top-3 right-3 w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors duration-300 shadow-lg transform hover:scale-110"
                  >
                    ❤️
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-indigo-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-pink-500">${product.price}</span>
                    <div className="flex text-pink-300 text-sm">
                      {"★".repeat(5)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-indigo-900 text-white py-2 rounded-lg hover:bg-indigo-800 transition-colors duration-300 font-medium text-sm transform hover:-translate-y-1"
                    >
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="w-10 h-10 bg-indigo-100 text-indigo-900 rounded-lg hover:bg-indigo-200 transition-colors duration-300 flex items-center justify-center transform hover:-translate-y-1"
                    >
                      👁️
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-indigo-100">
            <div className="text-8xl mb-6 animate-bounce text-pink-500">❤️</div>
            <h3 className="text-3xl font-black text-indigo-900 mb-4">
              No Favorites Yet
            </h3>
            <p className="text-blue-800 text-lg mb-8 max-w-md mx-auto">
              Start exploring our products and add your favorites to see them here!
            </p>
            <Link
              to="/shop"
              className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2 transform hover:-translate-y-1"
            >
              🛍️ Start Shopping
            </Link>
          </div>
        )}

        {/* Quick Actions */}
        {favorites.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-indigo-100">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4">
                Love your favorites?
              </h3>
              <p className="text-blue-800 mb-6">
                Add them to your cart or continue shopping for more amazing products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="bg-indigo-900 text-white px-8 py-3 rounded-xl hover:bg-indigo-800 transition-colors duration-300 font-semibold transform hover:-translate-y-1"
                >
                  Continue Shopping
                </Link>
                <Link
                  to="/cart"
                  className="bg-pink-500 text-white px-8 py-3 rounded-xl hover:bg-pink-600 transition-colors duration-300 font-semibold transform hover:-translate-y-1"
                >
                  View Cart
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}