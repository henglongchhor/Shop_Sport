import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { user } = useAuth();
  const { cart, removeFromCart, updateQty, totalPrice } = useCart();
  const navigate = useNavigate();

  // 🔒 Redirect to login if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // 🛒 Empty cart UI
  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center py-20 text-center px-6">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
          alt="Empty Cart"
          className="w-40 h-40 mb-6 opacity-80"
        />
        <h2 className="text-2xl font-semibold text-indigo-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-blue-800 mb-6">Start shopping and add items to cart</p>
        <Link
          to="/shop"
          className="px-6 py-3 bg-indigo-900 text-white rounded-lg font-semibold hover:bg-indigo-800 transition transform hover:-translate-y-1"
        >
          🛍️ Go to Shop
        </Link>
      </div>
    );
  }

  // ✅ Main cart UI
  return (
    <div className="min-h-screen bg-indigo-50 py-8">
      <div className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-indigo-100">
        <h1 className="text-3xl font-bold text-indigo-900 mb-6 border-b border-indigo-100 pb-3">
          🛒 Your Shopping Cart
        </h1>

        <div className="space-y-5">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center gap-5 border border-indigo-100 rounded-lg p-4 hover:shadow-md transition-all bg-white"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-md border border-indigo-100"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-semibold text-indigo-900">
                  {item.name}
                </h3>
                
                {/* Size Display - Only showing size */}
                {item.selectedSize && (
                  <div className="mt-2">
                    <p className="text-blue-800 text-sm">
                      Size: <span className="font-medium">{item.selectedSize}</span>
                    </p>
                  </div>
                )}
                
                <div className="mt-3 flex justify-center sm:justify-start items-center gap-2">
                  <label className="text-blue-800 text-sm">Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => updateQty(item.id, Number(e.target.value))}
                    className="w-20 border border-indigo-200 rounded-md p-1 text-center focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="text-lg font-semibold text-pink-500">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="mt-2 text-pink-500 hover:text-pink-700 text-sm font-medium transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 🧾 Summary Section */}
        <div className="mt-8 border-t border-indigo-100 pt-6 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-xl font-bold text-indigo-900">
            Total: <span className="text-pink-500">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="mt-4 sm:mt-0 px-6 py-3 bg-pink-500 text-white rounded-lg font-semibold hover:bg-pink-600 transition transform hover:-translate-y-1 hover:shadow-lg"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}