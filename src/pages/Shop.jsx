import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { Search, Filter, ShoppingBag } from 'lucide-react';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // Search and category state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch products
  useEffect(() => {
    fetch('/public/data/products.json')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading)
    return (
      <div className="min-h-screen bg-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-800 text-lg">Loading products...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-indigo-50">
      {/* 🌟 Enhanced Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-20 relative bg-gradient-to-br from-indigo-900 via-blue-800 to-purple-900 text-white rounded-b-3xl overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-indigo-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-700 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            ></div>
          ))}
        </div>

        {/* LEFT SIDE - Content */}
        <div className="md:w-1/2 space-y-10 text-center md:text-left relative z-10">
          <div 
            className="inline-block mb-4"
            data-aos="fade-down"
            data-aos-delay="200"
          >
            <span className="bg-white/20 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium border border-white/30">
              🛍️ Premium Sports Collection
            </span>
          </div>
          
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            Discover Your Perfect{" "}
            <span className="text-pink-300 animate-pulse">Sports Gear</span>
          </h1>
          
          <p 
            className="text-white/80 text-lg max-w-md mx-auto md:mx-0 leading-relaxed"
            data-aos="fade-right"
            data-aos-delay="400"
          >
            From running shoes to workout apparel, find everything you need to
            stay active and perform your best.
          </p>

          <div 
            className="flex items-center gap-4 pt-4"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{products.length}+</div>
              <div className="text-white/60 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-white/60 text-sm">Brands</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">100K+</div>
              <div className="text-white/60 text-sm">Customers</div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative z-10">
          <div 
            className="relative"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <img
              src="/src/assets/image/homepage/image.png"
              alt="Sports hero"
              className="rounded-3xl shadow-2xl w-full max-w-md object-cover transform hover:scale-105 transition-transform duration-700"
            />
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-bold animate-bounce shadow-lg">
              NEW
            </div>
            {/* Image Glow Effect */}
            <div className="absolute inset-0 rounded-3xl bg-indigo-700 opacity-20 blur-xl -z-10 animate-pulse"></div>
          </div>
        </div>

        {/* Animated Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="fill-current text-indigo-50 w-full h-12 animate-wave"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              opacity=".25"
              className="shape-fill"
            ></path>
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              opacity=".5"
              className="shape-fill"
            ></path>
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              className="shape-fill"
            ></path>
          </svg>
        </div>
      </section>

      {/* 🔍 Enhanced Search and Categories Section */}
      <section className="container mx-auto px-6 md:px-20 py-12">
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-indigo-100 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-600" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-indigo-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 text-lg bg-indigo-50/50 hover:bg-white"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <Filter size={20} className="text-indigo-900" />
              <div className="flex flex-wrap gap-2">
                {['All', 'Shoes', 'Clothes', 'Balls'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-indigo-900 to-blue-800 text-white shadow-lg'
                        : 'bg-indigo-100 text-indigo-900 hover:bg-indigo-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-blue-800">
            Showing <span className="font-bold text-indigo-900">{filteredProducts.length}</span> products
            {searchTerm && (
              <span> for "<span className="font-bold text-indigo-900">{searchTerm}</span>"</span>
            )}
            {selectedCategory !== 'All' && (
              <span> in <span className="font-bold text-indigo-900">{selectedCategory}</span></span>
            )}
          </div>
        </div>

        {/* 🛍️ Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag size={64} className="mx-auto text-indigo-300 mb-4" />
            <h3 className="text-2xl font-bold text-indigo-900 mb-2">No products found</h3>
            <p className="text-blue-800 mb-6">
              {searchTerm 
                ? `No products matching "${searchTerm}" in ${selectedCategory}`
                : `No products available in ${selectedCategory}`
              }
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white px-8 py-3 rounded-2xl font-semibold hover:from-indigo-800 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              View All Products
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            data-aos="fade-up"
          >
            Can't Find What You're Looking For?
          </h2>
          <p 
            className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Contact our expert team for personalized recommendations and special orders.
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <button className="bg-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-2xl">
              Contact Support
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-900 transform hover:scale-105 transition-all duration-300">
              Request Custom Order
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}