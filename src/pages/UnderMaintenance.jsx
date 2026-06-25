import { Link } from 'react-router-dom';
import { FaTools, FaClock, FaEnvelope, FaHome } from 'react-icons/fa';
import { GiProgression } from 'react-icons/gi';
import { useState, useEffect } from 'react';

function UnderMaintenance() {
  // Set your target date (e.g., 3 days from now)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 3); // 3 days from now
  targetDate.setHours(targetDate.getHours() + 12); // Plus 12 hours
  targetDate.setMinutes(targetDate.getMinutes() + 45); // Plus 45 minutes

  const calculateTimeLeft = () => {
    const difference = targetDate - new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      // Timer expired
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format numbers to always show 2 digits
  const formatNumber = (num) => {
    return num < 10 ? `0${num}` : num;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-50 flex flex-col items-center justify-center p-6 text-center mt-5">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden p-8 md:p-10">
        {/* Animated Construction Illustration */}
        <div className="relative mb-8">
          <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-tr from-green-100 to-green-200 flex items-center justify-center">
            <div className="relative">
              <FaTools className="text-7xl text-green-600 animate-spin-slow" />
              <GiProgression className="absolute -bottom-2 -right-4 text-4xl text-yellow-500 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          <span className="text-green-600">Under Construction</span>
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          We're working hard to bring you an amazing experience!
        </p>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
          <div className="flex items-center justify-center">
            <FaClock className="text-yellow-500 mr-3 text-xl" />
            <p className="text-yellow-700 font-medium">
              This page is currently being updated. Please check back soon!
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
          <div 
            className="bg-green-600 h-4 rounded-full animate-progress" 
            style={{ width: '75%' }}
          ></div>
        </div>

        {/* Countdown Timer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-gray-500 mb-2">Expected to be ready in:</p>
          <div className="flex justify-center gap-3">
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <span className="text-2xl font-bold text-green-700">
                {formatNumber(timeLeft.days)}
              </span>
              <span className="text-gray-500 text-sm block">Days</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <span className="text-2xl font-bold text-green-700">
                {formatNumber(timeLeft.hours)}
              </span>
              <span className="text-gray-500 text-sm block">Hours</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <span className="text-2xl font-bold text-green-700">
                {formatNumber(timeLeft.minutes)}
              </span>
              <span className="text-gray-500 text-sm block">Minutes</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <span className="text-2xl font-bold text-green-700">
                {formatNumber(timeLeft.seconds)}
              </span>
              <span className="text-gray-500 text-sm block">Seconds</span>
            </div>
          </div>
        </div>

        {/* Navigation Options */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            to="/"
            className="flex items-center justify-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
          >
            <FaHome className="mr-2" />
            Return Home
          </Link>
          <a
            href="mailto:support@khetigrow.com"
            className="flex items-center justify-center px-6 py-3 border-2 border-green-600 text-green-600 font-medium rounded-lg hover:bg-green-50 transition-all duration-300"
          >
            <FaEnvelope className="mr-2" />
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}

export default UnderMaintenance;