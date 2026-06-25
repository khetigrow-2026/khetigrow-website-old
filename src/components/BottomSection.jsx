import React, { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import Testimonials from './Testimonials';
import Quality from './Quality';

gsap.registerPlugin(ScrollTrigger);

export default function BottomSection() {
  const ctaRef = useRef(null);

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "KhetiGrow transformed my farm's output. Their expert advice and market access tools are a game-changer for profitability.",
      author: "Rajesh Kumar",
      location: "Farmer, Punjab",
      image:
        "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=100",
    },
    {
      quote:
        "The ease of selling my crops directly through KhetiGrow has significantly increased my income.",
      author: "Priya Devi",
      location: "Farmer, Maharashtra",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100",
    },
    {
      quote:
        "Their soil testing and consultation helped me understand my land better. My yields improved by 25%!",
      author: "Sunil Verma",
      location: "Farmer, Uttar Pradesh",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
  ];

  const goToNextTestimonial = useCallback(() => {
    setCurrentTestimonialIndex(
      (prev) => (prev + 1) % testimonials.length
    );
  }, [testimonials.length]);

  const goToPrevTestimonial = useCallback(() => {
    setCurrentTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, [testimonials.length]);

  useEffect(() => {
    const interval = setInterval(goToNextTestimonial, 7000);
    return () => clearInterval(interval);
  }, [goToNextTestimonial]);

  useEffect(() => {
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <div className="bg-[#2f4a35] font-sans overflow-hidden">

      {/* Testimonials */}
      <Testimonials />

      {/* Quality Products Section */}
      <Quality />


      {/* CTA Section */}
      <section
        ref={ctaRef}
        className="py-20 bg-gradient-to-b from-white to-yellow-50 text-black/70 text-center"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="text-[#efa923]">Transform Your Farm?</span>
          </h2>

          <p className="text-xl max-w-3xl mx-auto mb-10 opacity-90">
            Join thousands of farmers already increasing yields and profits
            with KhetiGrow.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/contact"
              className="border-2 border-[#efa923] text-[#efa923] font-semibold px-8 py-3 rounded-lg hover:bg-[#efa923] hover:text-black transition-all duration-300"
            >
              Get Started Now
            </a>

            <a
              href="/about"
              className="bg-[#efa923] text-black font-semibold px-8 py-3 rounded-lg hover:bg-transparent hover:text-[#efa923] hover:border-[#efa923] border-2 border-transparent transition-all duration-300"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
