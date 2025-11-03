import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-indigo-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg border border-indigo-100 mb-6">
            <span className="text-3xl text-pink-500">❤️</span>
            <h1 className="text-4xl md:text-5xl font-black text-indigo-900">
              My Wishlist
            </h1>
          </div>
          <p className="text-blue-800 text-lg max-w-2xl mx-auto">
            Your curated collection of loved products
          </p>
        </div>

        {wishlist.length === 0 ? (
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
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-indigo-100 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-indigo-900 mb-1 line-clamp-2">{item.name}</h3>
                  <p className="text-pink-500 mb-3 font-medium text-lg">${item.price}</p>

                  <div className="flex justify-center gap-2 flex-wrap">
                    <Link
                      to={`/product/${item.id}`}
                      className="px-4 py-2 bg-indigo-100 text-indigo-900 rounded-lg text-sm hover:bg-indigo-200 transition-all duration-300 transform hover:-translate-y-1"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 bg-indigo-900 text-white rounded-lg text-sm hover:bg-indigo-800 transition-all duration-300 transform hover:-translate-y-1"
                    >
                      🛒 Add to Cart
                    </button>

                    <button
                      onClick={() => toggleWishlist(item)}
                      className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        {wishlist.length > 0 && (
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