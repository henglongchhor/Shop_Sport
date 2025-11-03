import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  Users,
  Star,
  Shield,
  Navigation
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
      easing: 'ease-in-out',
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-indigo-50">
      {/* Hero Section - Updated Color Scheme */}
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
        <div className="md:w-1/2 space-y-6 text-center md:text-left relative z-10">
          <div 
            className="inline-block mb-4"
            data-aos="fade-down"
            data-aos-delay="200"
          >
            <span className="bg-white/20 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium border border-white/30">
              📞 Contact Us
            </span>
          </div>
          
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            Get In{" "}
            <span className="text-pink-300 animate-pulse">Touch</span>
          </h1>
          
          <p 
            className="text-white/80 text-lg max-w-md mx-auto md:mx-0 leading-relaxed"
            data-aos="fade-right"
            data-aos-delay="400"
          >
            We're here to help you with any questions about our products, services, 
            or your athletic journey. Reach out and let's connect!
          </p>

          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <button 
              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-pink-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
            >
              <span className="relative z-10 flex items-center gap-2">
                Send Message 
                <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            
            <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1">
              Call Now
            </button>
          </div>

          {/* Animated Stats */}
          <div 
            className="grid grid-cols-3 gap-8 pt-8 max-w-md"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            {[
              { number: 24, suffix: "/7", label: "Support" },
              { number: 15, suffix: "min", label: "Avg Response" },
              { number: 98, suffix: "%", label: "Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="text-2xl font-bold text-white">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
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
              src="/src/assets/image/homepage/hero_contact.png"
              alt="Contact SportShozp"
              className="rounded-3xl shadow-2xl w-full max-w-md object-cover transform hover:scale-105 transition-transform duration-700"
            />
            {/* Floating Badges */}
            <div className="absolute -top-4 -right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-bold animate-bounce shadow-lg">
              SUPPORT
            </div>
            <div className="absolute -bottom-4 -left-4 bg-pink-300 text-indigo-900 px-4 py-2 rounded-full font-bold animate-bounce shadow-lg animation-delay-1000">
              24/7 HELP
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

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div 
            className="text-center mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-4xl font-bold text-indigo-900 mb-4">
              Why Choose <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Our Support</span>
            </h2>
            <p className="text-xl text-blue-800 max-w-2xl mx-auto">
              We're committed to providing the best customer experience in the sports industry
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Expert Team",
                description: "Our support staff consists of former athletes and sports experts who understand your needs.",
                color: "indigo",
                delay: 200
              },
              {
                icon: Star,
                title: "Premium Service",
                description: "Experience 5-star customer service with personalized solutions for your sports equipment needs.",
                color: "pink",
                delay: 400
              },
              {
                icon: Shield,
                title: "Guaranteed Support",
                description: "We stand behind our products with comprehensive warranty and support programs.",
                color: "blue",
                delay: 600
              }
            ].map((item, index) => (
              <div
                key={item.title}
                data-aos="flip-up"
                data-aos-delay={item.delay}
                className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-2 border border-indigo-100"
              >
                <div className={`w-20 h-20 bg-${item.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`text-${item.color === 'indigo' ? 'indigo-900' : item.color === 'pink' ? 'pink-500' : 'blue-800'}`} size={40} />
                </div>
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">{item.title}</h3>
                <p className="text-blue-800 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section id="contact-form" className="py-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-12">
            
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div 
                className="text-center lg:text-left"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <h2 className="text-4xl font-bold text-indigo-900 mb-4">
                  Let's Start a <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Conversation</span>
                </h2>
                <p className="text-blue-800 text-lg leading-relaxed">
                  We're always happy to hear from our customers. Reach out to us through any of these channels.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: "Visit Our Store",
                    content: "123 Sports Avenue\nFitness City, FC 12345\nUnited States",
                    subContent: "Free parking available",
                    color: "indigo",
                    delay: 200
                  },
                  {
                    icon: Phone,
                    title: "Call Us",
                    content: "+1 (555) 123-4567\n+1 (555) 123-4568",
                    subContent: "Mon-Fri: 9AM-6PM | Sat-Sun: 10AM-4PM",
                    color: "pink",
                    delay: 300
                  },
                  {
                    icon: Mail,
                    title: "Email Us",
                    content: "support@sportshop.com\nsales@sportshop.com",
                    subContent: "We reply within 2 hours during business hours",
                    color: "blue",
                    delay: 400
                  },
                  {
                    icon: Clock,
                    title: "Business Hours",
                    content: "Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 10:00 AM - 4:00 PM\nSunday: 10:00 AM - 4:00 PM",
                    subContent: "Extended hours during sports seasons",
                    color: "pink",
                    delay: 500
                  }
                ].map((item, index) => (
                  <div
                    key={item.title}
                    data-aos="fade-right"
                    data-aos-delay={item.delay}
                    className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-2 border border-indigo-100"
                  >
                    <div className={`w-14 h-14 bg-${item.color}-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`text-${item.color === 'indigo' ? 'indigo-900' : item.color === 'pink' ? 'pink-500' : 'blue-800'}`} size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-indigo-900 mb-2 text-lg">{item.title}</h3>
                      <p className="text-blue-800 whitespace-pre-line">{item.content}</p>
                      {item.subContent && (
                        <p className="text-blue-600 text-sm mt-1">{item.subContent}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div 
                className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-indigo-100"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                {!submitted ? (
                  <>
                    <div className="text-center lg:text-left mb-8">
                      <h2 className="text-3xl font-bold text-indigo-900 mb-3">
                        Send us a <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Message</span>
                      </h2>
                      <p className="text-blue-800 text-lg">
                        Fill out the form below and we'll get back to you as soon as possible.
                      </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div
                          data-aos="fade-up"
                          data-aos-delay="300"
                        >
                          <label className="block text-sm font-semibold text-indigo-900 mb-3">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-200 text-lg"
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div
                          data-aos="fade-up"
                          data-aos-delay="400"
                        >
                          <label className="block text-sm font-semibold text-indigo-900 mb-3">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-200 text-lg"
                            placeholder="Enter your email address"
                          />
                        </div>
                      </div>

                      <div
                        data-aos="fade-up"
                        data-aos-delay="500"
                      >
                        <label className="block text-sm font-semibold text-indigo-900 mb-3">
                          Your Message *
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows="6"
                          required
                          className="w-full px-4 py-4 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-200 text-lg resize-none"
                          placeholder="Tell us how we can help you..."
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        data-aos="fade-up"
                        data-aos-delay="600"
                        className="w-full bg-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-pink-600 transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
                      >
                        Send Message
                      </button>
                    </form>
                  </>
                ) : (
                  <div 
                    className="text-center py-12"
                    data-aos="zoom-in"
                  >
                    <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle className="w-12 h-12 text-pink-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-indigo-900 mb-4">Message Sent Successfully!</h3>
                    <p className="text-blue-800 mb-8 text-lg max-w-md mx-auto leading-relaxed">
                      Thank you for contacting SportShop! We've received your message and our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="bg-pink-500 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-pink-600 transition-colors duration-200 shadow-md"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-indigo-900 mb-4">
              Find Our <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Location</span>
            </h2>
            <p className="text-xl text-blue-800 max-w-2xl mx-auto">
              Visit our flagship store in the heart of Fitness City
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Map Section */}
            <div 
              className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-8 shadow-xl border border-indigo-100"
              data-aos="fade-right"
            >
              <div className="h-96 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="text-center text-blue-800">
                  <Navigation size={48} className="mx-auto mb-4 text-indigo-900" />
                  <p className="text-lg font-semibold">Interactive Map</p>
                  <p className="text-sm">123 Sports Avenue, Fitness City</p>
                </div>
                {/* Map markers */}
                <div className="absolute top-1/3 left-1/3 w-8 h-8 bg-pink-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-pink-300 rounded-full border-4 border-white shadow-lg animate-pulse delay-1000"></div>
              </div>
            </div>

            {/* Location Details */}
            <div 
              className="space-y-6"
              data-aos="fade-left"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">Store Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-indigo-900 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-indigo-900">Address</p>
                      <p className="text-blue-800">123 Sports Avenue<br />Fitness City, FC 12345<br />United States</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-pink-500 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-indigo-900">Store Hours</p>
                      <p className="text-blue-800">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: 10:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-blue-800 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-indigo-900">Phone</p>
                      <p className="text-blue-800">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4">Store Features</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
                    Free parking available
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
                    Wheelchair accessible
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
                    Expert fitting services
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
                    Try before you buy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Ready to Get Started?
          </h2>
          <p 
            className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Contact us today and experience the SportShop difference
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <button className="group bg-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-600 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-2xl flex items-center justify-center gap-3">
              +1 (555) 123-4567
              <Phone size={20} className="group-hover:scale-110 transition-transform" />
            </button>
            <button className="group border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-900 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
              Visit Store
              <MapPin size={20} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}