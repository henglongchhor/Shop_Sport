import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = value;
          const increment = end / (duration * 60);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(start));
            }
          }, 1000 / 60);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`counter-${value}`);
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [value, duration, hasAnimated]);

  return (
    <span id={`counter-${value}`}>
      {count}{suffix}
    </span>
  );
};

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <div className="min-h-screen bg-indigo-50">

      {/* 🌟 Enhanced Hero Section with New Color Scheme */}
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

        <div className="md:w-1/2 space-y-6 text-center md:text-left relative z-10">
          <div 
            className="inline-block mb-4"
            data-aos="fade-down"
            data-aos-delay="200"
          >
            <span className="bg-white/20 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium border border-white/30">
              🚀 Premium Sports Collection
            </span>
          </div>
          
          <h1 
            className="text-4xl md:text-5xl font-extrabold leading-tight"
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
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <Link
              to="/shop"
              className="group relative bg-pink-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
            >
              <span className="relative z-10 flex items-center gap-2">
                Shop Now 
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </Link>
            
            <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1">
              Explore More
            </button>
          </div>

          {/* Animated Stats */}
          <div 
            className="grid grid-cols-3 gap-8 pt-8 max-w-md"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            {[
              { number: 10000, suffix: "+", label: "Products" },
              { number: 50, suffix: "+", label: "Brands" },
              { number: 100000, suffix: "+", label: "Customers" }
            ].map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="text-2xl font-bold text-white">
                  <AnimatedCounter 
                    value={stat.number} 
                    duration={2} 
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative z-10">
          <div 
            className="relative"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <img
              src="/src/assets/image/homepage/gettyimages-1454440604-612x612-Picsart-AiImageEnhancer.jpg"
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

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* 🏆 Enhanced Featured Sections with New Colors */}
      {[
        { title: "Football Shoes", folder: "shoes" },
        { title: "Clothes", folder: "clothes" },
        { title: "Balls", folder: "ball" },
      ].map((section, index) => (
        <section
          key={index}
          className="container mx-auto px-6 py-20 border-b border-indigo-100 last:border-0"
        >
          <div 
            className="text-center mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-900 mb-4">
              {section.title} Products
            </h2>
            <p className="text-blue-800 text-lg max-w-2xl mx-auto">
              Handpicked excellence from our premium collection
            </p>
          </div>

          {/* Enhanced Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
           {section.title === "Football Shoes" && [
  {
    name: "Nike Phantom",
    description: "Lightweight boots with precision control and dynamic fit technology.",
    price: "$129.99",
  },
  {
    name: "Adidas Predator",
    description: "Engineered grip zones deliver elite ball control and power.",
    price: "$149.99",
  },
  {
    name: "Puma Future Ultimate",
    description: "Adaptive fit and agility-enhancing traction for modern players.",
    price: "$139.99",
  },
  {
    name: "Under Armour",
    description: "Built for explosive speed and lasting comfort on every play.",
    price: "$119.99",
  },
].map((product, index) => (
  <div
    key={index}
    className="group relative rounded-2xl overflow-hidden border border-indigo-100 bg-white transform transition-all duration-500 ease-in-out hover:shadow-2xl"
    data-aos="fade-up"
    data-aos-delay={index * 100}
  >
    <div className="relative overflow-hidden bg-indigo-50 h-56">
      <img
        src={`/src/assets/image/homepage/shoes${index + 1}.png`}
        alt={product.name}
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
      />
    </div>
    <div className="p-6 transition-all duration-500">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-indigo-900 mb-2 group-hover:text-pink-500 transition-colors duration-300">
          {product.name}
        </h3>
        <div className="text-pink-300 flex text-sm">{"★".repeat(5)}</div>
      </div>
      <p className="text-blue-800 mb-4 text-sm leading-relaxed">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-pink-500">{product.price}</span>
        <span className="text-indigo-900 text-sm font-semibold bg-indigo-50 px-2 py-1 rounded">In Stock</span>
      </div>
    </div>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
  </div>
))}

{section.title === "Clothes" && [
  {
    name: "Adidas Training",
    description: "Breathable fabric keeps you dry and comfortable during workouts.",
    price: "$39.99",
  },
  {
    name: "Nike Dri-FIT",
    description: "Moisture-wicking jersey made for training and casual wear.",
    price: "$44.99",
  },
  {
    name: "Puma Sports",
    description: "Lightweight hoodie with premium cotton blend for all-day comfort.",
    price: "$49.99",
  },
  {
    name: "Under Armour",
    description: "Stretchable and durable shorts for every sport activity.",
    price: "$34.99",
  },
].map((product, index) => (
  <div
    key={index}
    className="group relative rounded-2xl overflow-hidden border border-indigo-100 bg-white transform transition-all duration-500 ease-in-out hover:shadow-2xl"
    data-aos="fade-up"
    data-aos-delay={index * 100}
  >
    <div className="relative overflow-hidden bg-indigo-50 h-56">
      <img
        src={`/src/assets/image/homepage/clothes${index + 1}.png`}
        alt={product.name}
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
      />
    </div>
    <div className="p-6 transition-all duration-500">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-indigo-900 mb-2 group-hover:text-pink-500 transition-colors duration-300">
          {product.name}
        </h3>
        <div className="text-pink-300 flex text-sm">{"★".repeat(5)}</div>
      </div>
      <p className="text-blue-800 mb-4 text-sm leading-relaxed">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-pink-500">{product.price}</span>
        <span className="text-indigo-900 text-sm font-semibold bg-indigo-50 px-2 py-1 rounded">In Stock</span>
      </div>
    </div>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
  </div>
))}

{section.title === "Balls" && [
  {
    name: "Adidas",
    description: "Official match ball engineered for perfect flight and durability.",
    price: "$99.99",
  },
  {
    name: "Nike Flight",
    description: "Aerodynamic grooves for stable flight and superior accuracy.",
    price: "$89.99",
  },
  {
    name: "Puma Orbita",
    description: "High-performance ball with excellent touch and rebound.",
    price: "$79.99",
  },
  {
    name: "Molten UEFA",
    description: "Professional-grade training ball with precise balance and control.",
    price: "$69.99",
  },
].map((product, index) => (
  <div
    key={index}
    className="group relative rounded-2xl overflow-hidden border border-indigo-100 bg-white transform transition-all duration-500 ease-in-out hover:shadow-2xl"
    data-aos="fade-up"
    data-aos-delay={index * 100}
  >
    <div className="relative overflow-hidden bg-indigo-50 h-56">
      <img
        src={`/src/assets/image/homepage/ball${index + 1}.png`}
        alt={product.name}
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
      />
    </div>
    <div className="p-6 transition-all duration-500">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-indigo-900 mb-2 group-hover:text-pink-500 transition-colors duration-300">
          {product.name}
        </h3>
        <div className="text-pink-300 flex text-sm">{"★".repeat(5)}</div>
      </div>
      <p className="text-blue-800 mb-4 text-sm leading-relaxed">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-pink-500">{product.price}</span>
        <span className="text-indigo-900 text-sm font-semibold bg-indigo-50 px-2 py-1 rounded">In Stock</span>
      </div>
    </div>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
  </div>
))}


          </div>

          {/* Enhanced View More Button */}
          <div 
            className="text-center mt-12"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 bg-indigo-900 text-white px-8 py-4 rounded-full font-medium hover:bg-indigo-800 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl shadow-md"
            >
              View More {section.title}
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>
        </section>
      ))}

      {/* 🎯 New Animated CTA Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <div 
            className="max-w-3xl mx-auto"
            data-aos="zoom-in"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Level Up Your Game?
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Join thousands of athletes who trust our premium sports equipment. 
              Start your journey to better performance today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="group bg-pink-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
              >
                <span className="flex items-center gap-2">
                  Start Shopping Now
                  <span className="group-hover:translate-x-1 transition-transform duration-300">🔥</span>
                </span>
              </Link>
              <button className="border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1">
                Contact Expert
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Add Custom Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes wave {
          0% { transform: translateX(0); }
          50% { transform: translateX(-10px); }
          100% { transform: translateX(0); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-wave {
          animation: wave 3s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}