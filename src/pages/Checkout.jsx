import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const { cart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Prepare order data
    const newOrder = {
      items: cart.map((item) => ({
        name: item.name,
        price: item.price * item.qty,
        quantity: item.qty,
      })),
      total: totalPrice,
      date: new Date().toISOString(),
      customer: form.name,
      address: form.address,
    };

    // ✅ Save to localStorage (per user)
    if (user) {
      const key = `orders_${user.email}`;
      const existingOrders = JSON.parse(localStorage.getItem(key)) || [];
      existingOrders.push(newOrder);
      localStorage.setItem(key, JSON.stringify(existingOrders));
    }

    // ✅ Clear cart and show success
    clearCart();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-indigo-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 p-12 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-pink-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-indigo-900 mb-4">Order Confirmed!</h1>
          <p className="text-blue-800 mb-8">
            Thank you for your purchase! Your order has been successfully placed.
          </p>
          <Link
            to="/shop"
            className="bg-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors transform hover:-translate-y-1"
          >
            Close
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indigo-50 py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Checkout</h1>
          <p className="text-blue-800">Complete your purchase</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 p-8">
            <h2 className="text-xl font-semibold text-indigo-900 mb-6">
              Shipping Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                  placeholder="Enter your address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={form.cardNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                  placeholder="1234 5678 9012 3456"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-pink-500 text-white py-4 rounded-lg font-semibold hover:bg-pink-600 transition-colors transform hover:-translate-y-1 hover:shadow-lg mt-6"
              >
                Pay ${totalPrice.toFixed(2)}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 p-8">
            <h2 className="text-xl font-semibold text-indigo-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-3 border-b border-indigo-100"
                >
                  <div>
                    <h3 className="font-medium text-indigo-900">{item.name}</h3>
                    <p className="text-blue-800 text-sm">Qty: {item.qty}</p>
                  </div>
                  <p className="font-semibold text-pink-500">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-indigo-100 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-indigo-900">Total</span>
                <span className="text-pink-500">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}