import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  Trophy, 
  Users, 
  Package, 
  Clock, 
  Target, 
  Eye,
  Star,
  Shield,
  Heart,
  ArrowRight,
  Play
} from "lucide-react";

// Animated counter component
const AnimatedCounter = ({ value, duration = 2 }) => {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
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
  }, [value, duration]);

  return <span id={`counter-${value}`}>{count}+</span>;
};

export default function About() {
  const [videoPlaying, setVideoPlaying] = React.useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
      easing: 'ease-in-out',
    });
  }, []);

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
        🏆 About SportShop
      </span>
    </div>
    
    <h1 
      className="text-2xl md:text-3xl lg:text-5xl font-extrabold leading-tight"
      data-aos="fade-right"
      data-aos-delay="300"
    >
      Empowering{" "}
      <span className="text-pink-300 animate-pulse">Athletes</span>{" "}
      Worldwide
    </h1>
    
    <p 
      className="text-white/80 text-lg max-w-md mx-auto md:mx-0 leading-relaxed"
      data-aos="fade-right"
      data-aos-delay="400"
    >
      From professional gear to expert guidance, we provide everything you need 
      to achieve your athletic potential and embrace an active lifestyle.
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
          Explore Products 
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
        </span>
      </Link>
      
      <button 
        onClick={() => document.getElementById('story').scrollIntoView({ behavior: 'smooth' })}
        className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1"
      >
        Our Story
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
            />{stat.suffix}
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
        src="/src/assets/image/homepage/hero_about.png"
        alt="About SportShop"
        className="rounded-3xl shadow-2xl w-full max-w-md object-cover transform hover:scale-105 transition-transform duration-700"
      />
      {/* Floating Badges */}
      <div className="absolute -top-4 -right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-bold animate-bounce shadow-lg">
        TRUSTED
      </div>
      <div className="absolute -bottom-4 -left-4 bg-pink-300 text-indigo-900 px-4 py-2 rounded-full font-bold animate-bounce shadow-lg animation-delay-1000">
        PREMIUM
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

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-12 lg:py-16">
        
        {/* Story Section */}
        <section id="story" className="mb-16 lg:mb-20" data-aos="fade-up">
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 xl:p-12 border border-indigo-100">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-4 lg:space-y-6">
                <div data-aos="fade-right" data-aos-delay="200">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">
                    Our Story
                  </h2>
                </div>
                
                <div className="space-y-3 lg:space-y-4 text-blue-800 leading-relaxed text-base lg:text-lg">
                  <p data-aos="fade-right" data-aos-delay="300">
                    Founded in 2024 by a team of passionate sports enthusiasts, SportShop began 
                    with a simple mission: to make quality sports equipment accessible to everyone. 
                  </p>
                  <p data-aos="fade-right" data-aos-delay="400">
                    What started as a small local store has grown into a trusted online destination, 
                    serving thousands of athletes across the country with premium gear and expert advice.
                  </p>
                  <p data-aos="fade-right" data-aos-delay="500">
                    Today, we continue to uphold our founding principles while embracing innovation 
                    and expanding our product range to meet the evolving needs of modern athletes.
                  </p>
                </div>
              </div>
              
              <div
                className="relative"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl lg:rounded-2xl p-6 lg:p-8 h-64 lg:h-80 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-3 lg:top-4 right-3 lg:right-4 w-16 lg:w-24 bg-indigo-200/30 rounded-full"></div>
                  <div className="absolute bottom-3 lg:bottom-4 left-3 lg:left-4 w-12 lg:w-16 h-12 lg:h-16 bg-blue-200/30 rounded-full"></div>
                  <div className="text-6xl lg:text-8xl z-10">🏀</div>
                </div>
                <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 w-16 lg:w-24 h-16 lg:h-24 bg-pink-300 rounded-xl lg:rounded-2xl rotate-12 opacity-90"></div>
                <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 w-14 lg:w-20 h-14 lg:h-20 bg-pink-500 rounded-xl lg:rounded-2xl -rotate-12 opacity-90"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16 lg:mb-20">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 border border-indigo-100 group cursor-pointer hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 lg:w-16 h-12 lg:h-16 bg-indigo-100 rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="text-indigo-900 w-6 h-6 lg:w-8 lg:h-8" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-indigo-900 mb-3 lg:mb-4">Our Mission</h3>
              <p className="text-blue-800 leading-relaxed text-base lg:text-lg">
                To empower athletes of all levels with high-quality sports equipment, 
                expert guidance, and innovative solutions that enhance performance 
                and fuel passion for sports.
              </p>
            </div>
            
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 border border-indigo-100 group cursor-pointer hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 lg:w-16 h-12 lg:h-16 bg-pink-100 rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="text-pink-500 w-6 h-6 lg:w-8 lg:h-8" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-indigo-900 mb-3 lg:mb-4">Our Vision</h3>
              <p className="text-blue-800 leading-relaxed text-base lg:text-lg">
                To become the most trusted sports equipment provider globally, 
                inspiring communities to embrace active lifestyles and achieve 
                their athletic potential.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16 lg:mb-20" data-aos="fade-up">
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 xl:p-12 border border-indigo-100">
            <div
              className="text-center mb-8 lg:mb-12"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-900 mb-3 lg:mb-4">
                Our <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Values</span>
              </h2>
              <p className="text-lg lg:text-xl text-blue-800 max-w-2xl mx-auto">
                The principles that guide everything we do at SportShop
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  icon: Trophy,
                  title: "Quality First",
                  description: "We partner with trusted brands to bring you products that meet the highest standards of performance and durability.",
                  color: "indigo",
                  delay: 200
                },
                {
                  icon: Heart,
                  title: "Customer Focus",
                  description: "Your satisfaction is our priority. We provide exceptional service and support at every step of your journey.",
                  color: "pink",
                  delay: 400
                },
                {
                  icon: Shield,
                  title: "Innovation",
                  description: "We continuously explore new technologies and sustainable practices to advance the world of sports.",
                  color: "blue",
                  delay: 600
                }
              ].map((value, index) => (
                <div
                  key={value.title}
                  data-aos="fade-up"
                  data-aos-delay={value.delay}
                  className="text-center p-4 lg:p-6 group cursor-pointer hover:scale-105 hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`w-16 lg:w-20 h-16 lg:h-20 bg-${value.color}-100 rounded-xl lg:rounded-2xl flex items-center justify-center mx-auto mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className={`text-${value.color === 'indigo' ? 'indigo-900' : value.color === 'pink' ? 'pink-500' : 'blue-800'} w-8 h-8 lg:w-10 lg:h-10`} />
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold text-indigo-900 mb-3 lg:mb-4">{value.title}</h3>
                  <p className="text-blue-800 leading-relaxed text-sm lg:text-base">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Showcase */}
        <section data-aos="fade-up">
          <div className="text-center mb-8 lg:mb-12" data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-900 mb-3 lg:mb-4">
              Meet Our <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-lg lg:text-xl text-blue-800 max-w-2xl mx-auto">
              Passionate sports enthusiasts dedicated to serving your athletic needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", sport: "🏀 Basketball", delay: 200 },
              { name: "Mike Chen", role: "Head of Product", sport: "⚽ Soccer", delay: 400 },
              { name: "Emily Davis", role: "Customer Success", sport: "🎾 Tennis", delay: 600 }
            ].map((member, index) => (
              <div
                key={member.name}
                data-aos="fade-up"
                data-aos-delay={member.delay}
                className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 text-center border border-indigo-100 group cursor-pointer hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 lg:w-24 h-16 lg:h-24 bg-gradient-to-br from-indigo-900 to-blue-800 rounded-full mx-auto mb-4 lg:mb-6 flex items-center justify-center text-white text-lg lg:text-2xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-indigo-900 mb-1 lg:mb-2">{member.name}</h3>
                <p className="text-pink-500 font-semibold mb-2 lg:mb-3 text-sm lg:text-base">{member.role}</p>
                <p className="text-blue-800 text-sm lg:text-base">{member.sport}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Clients Feedback Section */}
<section className="mb-16 lg:mb-20" data-aos="fade-up">
  <div className="text-center mb-8 lg:mb-12" data-aos="fade-up" data-aos-delay="200">
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-900 mb-3 lg:mb-4">
      What Our <span className="bg-gradient-to-r from-indigo-900 to-blue-800 bg-clip-text text-transparent">Clients Say</span>
    </h2>
    <p className="text-lg lg:text-xl text-blue-800 max-w-2xl mx-auto">
      Hear from athletes and sports enthusiasts who trust SportShop for their gear
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
    {[
      {
        name: "Alex Thompson",
        role: "Professional Basketball Player",
        feedback: "The quality of gear from SportShop is unmatched. Their customer service helped me find the perfect equipment for my training.",
        rating: 5,
        sport: "🏀 Basketball",
        delay: 200
      },
      {
        name: "Sarah Miller",
        role: "Marathon Runner",
        feedback: "As a long-distance runner, I depend on reliable gear. SportShop has never let me down. Fast shipping and premium quality!",
        rating: 5,
        sport: "🏃‍♀️ Running",
        delay: 400
      },
      {
        name: "Mike Rodriguez",
        role: "Fitness Coach",
        feedback: "I recommend SportShop to all my clients. The variety and quality of products make them my go-to sports equipment store.",
        rating: 4,
        sport: "💪 Fitness",
        delay: 600
      }
    ].map((client, index) => (
      <div
        key={client.name}
        data-aos="fade-up"
        data-aos-delay={client.delay}
        className="bg-white rounded-2xl lg:rounded-3xl shadow-xl p-6 lg:p-8 border border-indigo-100 group cursor-pointer hover:-translate-y-2 transition-all duration-300"
      >
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i}
              size={20}
              className={i < client.rating ? "text-pink-300 fill-pink-300" : "text-indigo-100"}
            />
          ))}
        </div>
        
        {/* Feedback Text */}
        <p className="text-blue-800 leading-relaxed mb-6 text-sm lg:text-base italic">
          "{client.feedback}"
        </p>
        
        {/* Client Info */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-900 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {client.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h4 className="font-bold text-indigo-900 text-base lg:text-lg">{client.name}</h4>
            <p className="text-pink-500 text-sm lg:text-base">{client.role}</p>
            <p className="text-blue-800 text-sm">{client.sport}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
      </div>

      {/* CTA Section */}
      <section data-aos="fade-up">
        <div className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white py-12 lg:py-16 xl:py-20 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-48 lg:w-72 h-48 lg:h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
          
          <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
            <h2 
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Ready to Elevate Your Game?
            </h2>
            <p 
              className="text-lg lg:text-xl text-indigo-100 mb-6 lg:mb-8 max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Join thousands of athletes who trust SportShop for their sports equipment needs.
            </p>
            <div data-aos="fade-up" data-aos-delay="600">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 lg:gap-3 bg-pink-500 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold hover:bg-pink-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-2xl text-sm lg:text-base"
              >
                Start Shopping Now
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}