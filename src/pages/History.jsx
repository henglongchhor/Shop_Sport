import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function History() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState("");

  // 🕓 Load order history (from localStorage)
  useEffect(() => {
    if (user) {
      const savedOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
      setOrders(savedOrders);
    }
  }, [user]);

  // ✅ Show delete confirmation modal
  const handleDeleteClick = (index) => {
    setOrderToDelete(index);
    setDeleteMessage(`Are you sure you want to delete Order #${index + 1}?`);
    setShowDeleteModal(true);
  };

  // ✅ Confirm delete action
  const confirmDelete = () => {
    if (orderToDelete !== null) {
      const updatedOrders = orders.filter((_, i) => i !== orderToDelete);
      setOrders(updatedOrders);
      localStorage.setItem(`orders_${user.email}`, JSON.stringify(updatedOrders));
      setShowDeleteModal(false);
      setOrderToDelete(null);
    }
  };

  // ✅ Cancel delete action
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setOrderToDelete(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center">
        <div className="text-center bg-white rounded-3xl shadow-lg border border-indigo-100 p-12 max-w-md mx-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">Authentication Required</h2>
          <p className="text-blue-800 mb-8">
            Please log in to view your order history.
          </p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center">
        <div className="text-center bg-white rounded-3xl shadow-lg border border-indigo-100 p-12 max-w-md mx-4">
          <div className="text-6xl mb-6 animate-bounce">🛍️</div>
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">No Orders Yet</h2>
          <p className="text-blue-800 mb-8">Start shopping and your purchases will appear here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indigo-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-lg border border-indigo-100 p-8">
          <h2 className="text-3xl font-bold text-indigo-900 mb-8 text-center">🧾 Purchase History</h2>
          <div className="space-y-6">
            {orders.map((order, index) => (
              <div key={index} className="border border-indigo-100 rounded-2xl p-6 hover:shadow-md transition-all bg-white">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-xl text-indigo-900">
                    Order #{index + 1}
                  </h3>
                  <span className="text-sm text-blue-800 bg-indigo-50 px-3 py-1 rounded-full">
                    {new Date(order.date).toLocaleString()}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border border-indigo-100 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-indigo-50 text-indigo-900">
                        <th className="px-4 py-3 font-semibold">Product</th>
                        <th className="px-4 py-3 text-center font-semibold">Quantity</th>
                        <th className="px-4 py-3 text-right font-semibold">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item, i) => (
                        <tr key={i} className="border-b border-indigo-100 hover:bg-indigo-50 transition-colors">
                          <td className="px-4 py-3 text-blue-800">{item.name}</td>
                          <td className="px-4 py-3 text-center text-blue-800">{item.quantity}</td>
                          <td className="px-4 py-3 text-right text-pink-500 font-semibold">${item.price.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-indigo-100">
                  <p className="text-lg font-bold text-indigo-900">
                    Total: <span className="text-pink-500">${order.total.toFixed(2)}</span>
                  </p>
                  <button
                    onClick={() => handleDeleteClick(index)}
                    className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors duration-300 font-medium transform hover:-translate-y-1"
                  >
                    Delete Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 transform animate-scaleIn">
            <div className="text-center">
              {/* Modal Icon */}
              <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 mb-4">
                <span className="text-2xl">⚠️</span>
              </div>
              
              {/* Modal Message */}
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Confirm Deletion
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {deleteMessage}
              </p>
              
              {/* Modal Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 py-3 px-4 rounded-xl font-semibold text-indigo-900 bg-indigo-100 hover:bg-indigo-200 transition-colors duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-pink-500 hover:bg-pink-600 transition-colors duration-300"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}