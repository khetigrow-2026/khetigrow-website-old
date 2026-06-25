import React, { useState, useEffect, useRef } from 'react';
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "KhetiGrow transformed my farm's output. Their expert advice and market access tools are a game-changer for profitability. Truly a blessing for modern farmers!",
      author: "Rajesh Kumar",
      location: "Farmer, Punjab",
      image: "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&ixid=MnwxfDB8MXxyYW5kb218fHx8fHx8fHwxNjI5MzYwNzY5&ixlib=rb-1.2.1&q=80&w=100"
    },
    {
      quote: "The ease of selling my crops directly through KhetiGrow's platform has significantly increased my income. No more middlemen, just fair prices and transparency.",
      author: "Priya Devi",
      location: "Farmer, Maharashtra",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&ixid=MnwxfDB8MXxyYW5kb218fHx8fHx8fHwxNjI5MzYwNzg1&ixlib=rb-1.2.1&q=80&w=100"
    },
    {
      quote: "Their soil testing and personalized consultation helped me understand my land better. My yields improved by 25% in just one season!",
      author: "Sunil Verma",
      location: "Farmer, Uttar Pradesh",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&ixid=MnwxfDB8MXxyYW5kb218fHx8fHx8fHwxNjI5MzYwODA0&ixlib=rb-1.2.1&q=80&w=100"
    },
    {
      quote: "The smart irrigation system saved me 40% water while improving my crop quality. Technology in farming is the future!",
      author: "Arun Patel",
      location: "Farmer, Gujarat",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&ixid=MnwxfDB8MXxyYW5kb218fHx8fHx8fHwxNjI5MzYwODI0&ixlib=rb-1.2.1&q=80&w=100"
    },
    {
      quote: "KhetiGrow's market predictions helped me get the best prices for my produce. Their AI tools are incredibly accurate.",
      author: "Meena Sharma",
      location: "Farmer, Rajasthan",
      image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&ixid=MnwxfDB8MXxyYW5kb218fHx8fHx8fHwxNjI5MzYwODQy&ixlib=rb-1.2.1&q=80&w=100"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [cardsToShow, setCardsToShow] = useState(3); // Default for desktop
  const sliderRef = useRef(null);

  // Handle responsive number of cards
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsToShow(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2); // Tablet
      } else {
        setCardsToShow(3); // Desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Infinite loop logic
  useEffect(() => {
    if (currentIndex === testimonials.length) {
      setTransitionEnabled(false);
      setCurrentIndex(0);
      setTimeout(() => setTransitionEnabled(true), 50);
    }
  }, [currentIndex, testimonials.length]);

  const goToPrev = () => {
    setCurrentIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev === testimonials.length + cardsToShow - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, cardsToShow]);

  // Duplicate testimonials for infinite loop
  const extendedTestimonials = [...testimonials, ...testimonials.slice(0, cardsToShow)];

  return (
    <section className="py-16 bg-[#2f4a35]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Farmers <span className="text-white">Love Us</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear what our community has to say about their experience
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Slider Container */}
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
                transitionProperty: transitionEnabled ? 'transform' : 'none'
              }}
              ref={sliderRef}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / cardsToShow}%` }}
                >
                  <div className="bg-gray-50 rounded-xl shadow-md p-6 h-full border border-gray-200 hover:shadow-lg transition-all duration-300">
                    <div className="flex justify-center mb-4">
                      <FaQuoteLeft className="text-green-600 text-2xl opacity-30" />
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 italic mb-6">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center justify-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-md object-cover mr-3 sm:mr-4"
                      />
                      <div>
                        <p className="font-semibold text-gray-800 text-sm sm:text-base">{testimonial.author}</p>
                        <p className="text-xs sm:text-sm text-gray-600">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 sm:-ml-4 bg-white w-8 h-8 sm:w-12 sm:h-12 rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-green-700 hover:bg-gray-100 transition-all duration-300 z-10"
            aria-label="Previous testimonial"
          >
            <FaArrowLeft className="text-sm sm:text-xl" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 sm:-mr-4 bg-white w-8 h-8 sm:w-12 sm:h-12 rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-green-700 hover:bg-gray-100 transition-all duration-300 z-10"
            aria-label="Next testimonial"
          >
            <FaArrowRight className="text-sm sm:text-xl" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentIndex % testimonials.length ? 'bg-yellow-400 sm:w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}