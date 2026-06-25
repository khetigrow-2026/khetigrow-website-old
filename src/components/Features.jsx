import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLeaf, FaTractor, FaShoppingCart, FaUserTie, FaSeedling, FaShieldAlt, FaChartLine, FaRupeeSign, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { GiFertilizerBag, GiWheat, GiPlantRoots } from 'react-icons/gi';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const heroHeadingRef = useRef();
  const heroSubheadingRef = useRef();
  const featureRefs = useRef([]);
  const solutionRefs = useRef([]);
  const impactStatsRefs = useRef([]);
  const ctaRef = useRef();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // GSAP Animations
    gsap.fromTo(heroHeadingRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
    gsap.fromTo(heroSubheadingRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.3, ease: "power3.out" }
    );
    gsap.fromTo('.hero-cta-button',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, delay: 0.6, ease: "back.out(1.7)" }
    );

    [...featureRefs.current, ...solutionRefs.current, ...impactStatsRefs.current].forEach((el, i) => {
      if (el) {
        gsap.fromTo(el,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            }
          }
        );
      }
    });

    gsap.fromTo('.what-we-provide-media',
      { opacity: 0, x: -100 },
      {
        opacity: 1, x: 0, duration: 1, ease: "power3.out",
        scrollTrigger: {
          trigger: '.what-we-provide-media',
          start: "top 75%",
          toggleActions: "play none none none",
          once: true,
        }
      }
    );

    gsap.fromTo(ctaRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        }
      }
    );
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-green-800 font-sans">

      {/* 1. Problem/Solution Introduction - Redesigned */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 text-black">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Solving <span className="text-amber-600">Farmers' Challenges</span>
            </h2>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Modern farming today comes with many badi problems — but KhetiGrow un challenges ko smart technology aur practical tools ki help se opportunities me badal deta hai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/3 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-amber-600 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center mb-4">
                <div className="bg-amber-500 p-3 rounded-full mr-4">
                  <FaTractor className="text-green-800 text-2xl" />
                </div>
                <h3 className="text-xl font-bold">Inefficient Practices</h3>
              </div>
              <p className="text-black/90 mb-4">Traditional farming me zyada time, water aur resources waste ho jate hain. <br />
                KhetiGrow ke AI-powered farming tools farmers ko seed planning, irrigation, fertilizing aur crop health ke liye smart guidance dete hain — taki farming har step par efficient ho.</p>
              <div className="flex items-center">
                <FaArrowRight className="text-amber-600 mr-2" />
                <span className="font-medium text-amber-600">Our AI-powered tools optimize every step</span>
              </div>
            </div>

            <div className="bg-black/3 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-amber-600 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center mb-4">
                <div className="bg-amber-500 p-3 rounded-full mr-4">
                  <FaRupeeSign className="text-green-800 text-2xl" />
                </div>
                <h3 className="text-xl font-bold">Market Challenges</h3>
              </div>
              <p className="text-black/90 mb-4">Beech me middlemen, fluctuating rates aur unfair pricing se farmer ki earning kam ho jati hai. <br /> KhetiGrow ka Direct Market Platform farmers ko seedha buyers se connect karta hai — fair price aur better profit ke saath.
              </p>
              <div className="flex items-center">
                <FaArrowRight className="text-amber-600 mr-2" />
                <span className="font-medium text-amber-600">Direct marketplace ensures fair prices</span>
              </div>
            </div>

            <div className="bg-black/3 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-amber-600 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center mb-4">
                <div className="bg-amber-500 p-3 rounded-full mr-4">
                  <FaLeaf className="text-green-800 text-2xl" />
                </div>
                <h3 className="text-xl font-bold">Sustainability Issues</h3>
              </div>
              <p className="text-black/90 mb-4">Climate change, poor soil health aur unpredictable weather farming ko long-term affect karta hai. <br /> KhetiGrow eco-friendly farming practices promote karta hai jo farmers aur environment dono ko protect karti hain.
              </p>
              <div className="flex items-center">
                <FaArrowRight className="text-amber-600 mr-2" />
                <span className="font-medium text-amber-600">Smart solutions for eco-friendly farming</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Provide - Services Showcase (Integrated) */}
      <section id="what-we-provide" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-800">
            What KhetiGrow <span className="text-green-600">Provides</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="what-we-provide-media">
              <img
                src="/farmerwithphone.avif"
                alt="Farmer using a tablet to manage farm activities"
                className="rounded-xl shadow-2xl transition-transform duration-500 hover:scale-102"
              />
            </div>

            <div>
              <ul className="space-y-8">
                {[
                  { icon: <FaShoppingCart className="text-green-500 text-3xl" />, title: "Agri E-commerce", desc: "Sell crops directly, maximize profits." },
                  { icon: <FaUserTie className="text-green-500 text-3xl" />, title: "Expert Consultation", desc: "Get personalized farming advice & soil testing." },
                  { icon: <FaShieldAlt className="text-green-500 text-3xl" />, title: "Crop Insurance", desc: "Protect against unforeseen agricultural risks." },
                  { icon: <FaChartLine className="text-green-500 text-3xl" />, title: "Smart Dashboard", desc: "Track farm performance, income, and expenses." },
                ].map((item, index) => (
                  <li key={index} ref={el => featureRefs.current[index] = el} className="flex items-start bg-green-50 p-6 rounded-lg shadow-md border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex-shrink-0 mr-5 mt-1">{item.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-green-800 mb-1">{item.title}</h3>
                      <p className="text-green-700">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="text-center mt-10">
                <a href="/services" className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                  View All Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How You Can Grow With Us - Process/Benefits */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-800">
            How KhetiGrow <span className="text-green-600">Helps You Grow</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div ref={el => solutionRefs.current[0] = el} className="bg-white rounded-xl shadow-lg p-8 text-center border border-green-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 text-4xl">
                <GiPlantRoots />
              </div>
              <h3 className="text-2xl font-semibold text-green-800 mb-3">Optimize Yields</h3>
              <p className="text-green-700">AI insights, smart suggestions aur real-time data se apne harvest ka output improve karo — high-quality crops ke saath.</p>
            </div>
            <div ref={el => solutionRefs.current[1] = el} className="bg-white rounded-xl shadow-lg p-8 text-center border border-green-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 text-4xl">
                <GiFertilizerBag />
              </div>
              <h3 className="text-2xl font-semibold text-green-800 mb-3">Reduce Costs</h3>
              <p className="text-green-700">Smart resource management + affordable equipment rentals = kam kharcha, zyada efficiency.</p>
            </div>
            <div ref={el => solutionRefs.current[2] = el} className="bg-white rounded-xl shadow-lg p-8 text-center border border-green-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 text-4xl">
                <FaRupeeSign />
              </div>
              <h3 className="text-2xl font-semibold text-green-800 mb-3">Boost Profits</h3>
              <p className="text-green-700">Seedha buyers ko sell karo, market trends samjho, aur apne hard work ka maximum return kamao.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}