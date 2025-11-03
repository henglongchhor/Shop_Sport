import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ArrowLeft, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, Ruler } from "lucide-react";

/* 🩵 Enhanced LoginModal */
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
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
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
            Please log in to add items to your shopping cart.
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

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);

  // Load product data
  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => String(p.id) === String(id));
        setProduct(found);
        setLoading(false);
      });
  }, [id]);

  // Check if product is in wishlist
  useEffect(() => {
    if (!product) return;
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setIsFavorite(stored.some((item) => item.id === product.id));
  }, [product]);

  // Get available sizes based on product category
  const getAvailableSizes = () => {
    const productId = parseInt(id);
    
    if (productId >= 1 && productId <= 8) {
      // Shoes - sizes 40 to 43
      return [40, 41, 42, 43];
    } else if (productId >= 9 && productId <= 18) {
      // Clothes - standard clothing sizes
      return ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    } else if (productId >= 19 && productId <= 26) {
      // Balls - different ball sizes
      return ['Size 3', 'Size 4', 'Size 5', 'Official Size'];
    } else {
      // Default sizes for other products
      return ['One Size'];
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      setShowModal(true);
      return;
    }
    
    if (getAvailableSizes().length > 1 && !selectedSize) {
      alert("Please select a size before adding to cart");
      return;
    }
    
    const productWithSize = {
      ...product,
      selectedSize: selectedSize
    };
    
    addToCart(productWithSize);
  };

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

  if (loading) return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="animate-pulse">
        <div className="h-6 bg-indigo-200 rounded w-1/4 mb-8"></div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-indigo-200 rounded-2xl h-96"></div>
          <div className="space-y-4">
            <div className="h-8 bg-indigo-200 rounded w-3/4"></div>
            <div className="h-4 bg-indigo-200 rounded w-full"></div>
            <div className="h-4 bg-indigo-200 rounded w-5/6"></div>
            <div className="h-6 bg-indigo-200 rounded w-1/4 mt-6"></div>
            <div className="h-12 bg-indigo-200 rounded w-full mt-8"></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <div className="bg-white rounded-2xl p-12 shadow-lg border border-indigo-100">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">Product Not Found</h2>
          <p className="text-blue-800 mb-8">The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-indigo-900 text-white rounded-xl font-medium hover:bg-indigo-800 transition-colors duration-300 flex items-center gap-2 mx-auto transform hover:-translate-y-1"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );

  // Mock product images for demonstration
  const productImages = [
    product.image,
    product.image, // In a real app, these would be different images
    product.image,
    product.image
  ];

  const availableSizes = getAvailableSizes();
  const productId = parseInt(id);

  return (
    <div className="min-h-screen bg-indigo-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-800 hover:text-indigo-900 mb-8 transition-colors duration-300 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span>Back to Products</span>
        </button>

        {/* Product Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="bg-indigo-50 rounded-2xl overflow-hidden aspect-square">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-indigo-50 rounded-xl overflow-hidden aspect-square border-2 transition-all duration-300 ${
                      selectedImage === index ? 'border-pink-500' : 'border-transparent hover:border-indigo-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-900 rounded-full text-sm font-medium mb-3">
                    {product.category}
                  </span>
                  <h1 className="text-3xl font-bold text-indigo-900 mb-2">{product.name}</h1>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-pink-300">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          fill={i < Math.floor(product.rating || 4.5) ? "currentColor" : "none"} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-blue-800">({product.reviewCount || 128} reviews)</span>
                  </div>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={handleToggleWishlist}
                  className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                    isFavorite 
                      ? 'bg-pink-100 text-pink-500' 
                      : 'bg-indigo-100 text-indigo-600 hover:bg-pink-100 hover:text-pink-500'
                  }`}
                >
                  <Heart
                    size={24}
                    fill={isFavorite ? "currentColor" : "none"}
                    strokeWidth={2}
                  />
                </button>
              </div>

              {/* Description */}
              <p className="text-blue-800 leading-relaxed mb-6">{product.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-indigo-900 mb-2">${product.price}</div>
                {product.originalPrice && (
                  <div className="text-lg text-blue-800 line-through">${product.originalPrice}</div>
                )}
              </div>

              {/* Size Selection */}
              {availableSizes.length > 1 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Ruler size={18} className="text-indigo-900" />
                    <h3 className="font-semibold text-indigo-900">Select Size</h3>
                  </div>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {availableSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-3 rounded-xl font-medium transition-all duration-300 border-2 transform hover:-translate-y-1 ${
                          selectedSize === size
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-indigo-200 bg-white text-indigo-900 hover:border-indigo-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  
                  {productId >= 1 && productId <= 8 && (
                    <p className="text-xs text-blue-800 mt-2">EU Sizes - Refer to size chart for conversion</p>
                  )}
                  
                  {productId >= 9 && productId <= 18 && (
                    <p className="text-xs text-blue-800 mt-2">Clothing sizes may vary. Check size guide.</p>
                  )}
                  
                  {productId >= 19 && productId <= 26 && (
                    <p className="text-xs text-blue-800 mt-2">
                      Size 3: Youth | Size 4: Junior | Size 5: Official Match Ball
                    </p>
                  )}
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-blue-800">
                  <Truck size={18} className="text-pink-500" />
                  <span>Free shipping</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-800">
                  <Shield size={18} className="text-indigo-900" />
                  <span>2-year warranty</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-800">
                  <RotateCcw size={18} className="text-pink-500" />
                  <span>30-day returns</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-auto">
                <button
                  onClick={handleAddToCart}
                  disabled={availableSizes.length > 1 && !selectedSize}
                  className={`flex-1 py-4 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 ${
                    availableSizes.length > 1 && !selectedSize
                      ? 'bg-indigo-200 text-indigo-500 cursor-not-allowed'
                      : 'bg-pink-500 text-white hover:bg-pink-600'
                  }`}
                >
                  <ShoppingCart size={20} />
                  <span>
                    {availableSizes.length > 1 && !selectedSize 
                      ? 'Select Size' 
                      : 'Add to Cart'
                    }
                  </span>
                </button>
              </div>

              {/* Stock Status */}
              <div className="mt-6 text-center">
                <span className="inline-flex items-center px-4 py-2 bg-pink-50 text-pink-700 rounded-full text-sm font-medium">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                  In Stock - Ready to Ship
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Sections */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <h3 className="font-semibold text-indigo-900 mb-3">Delivery Info</h3>
            <p className="text-sm text-blue-800">Free standard shipping. Express delivery available.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <h3 className="font-semibold text-indigo-900 mb-3">Returns</h3>
            <p className="text-sm text-blue-800">30-day return policy. No questions asked.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <h3 className="font-semibold text-indigo-900 mb-3">Support</h3>
            <p className="text-sm text-blue-800">24/7 customer support available for all products.</p>
          </div>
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