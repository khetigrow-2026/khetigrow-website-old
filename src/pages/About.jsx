import React, { useState, useRef, useEffect } from "react";
import {
  FaLeaf,
  FaUsers,
  FaAward,
  FaGlobe,
  FaChartLine,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaPause,
} from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

const About = () => {
  // State for active team member and carousel
  const [activeMember, setActiveMember] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [expandedStory, setExpandedStory] = useState(false);
  const videoRef = useRef(null);
  const testimonialInterval = useRef(null);
  const [showAll, setShowAll] = useState(false);

  // Team data
  const teamMembers = [
    {
      id: 1,
      name: "Samir Kumar",
      role: "Founder & CEO",
      bio: "#",
      image:
        "samir.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      id: 2,
      name: "Abhishek Kumar",
      role: "CTO",
      bio: "Tech visionary with expertise in agri-tech solutions. Former lead developer at a khetigrow-business.",
      image:
        "/Abhishek.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      id: 3,
      name: "Purushottam Kumar",
      role: "COO",
      bio: "#",
      image:
        "/Purushttom.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      id: 4,
      name: "Akshay Kumar",
      role: "CMO",
      bio: "#",
      image:
        "/Akshay.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      id: 4,
      name: "Mukesh Kumar",
      role: "AFM",
      bio: "#",
      image:
        "/Mukesh.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
    {
      id: 5,
      name: "Monu Kumar",
      role: "Product Manager",
      bio: "#",
      image:
        "/Monu.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },
      
  ];
  const displayedMembers = showAll ? teamMembers : teamMembers.slice(0, 4);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      quote:
        "KhetiGrow's technology increased our yield by 40% while reducing water usage. A game-changer for Indian farmers.",
      author: "Ramesh Singh, Farmer (Bihar)",
      role: "Verified User",
    },
    {
      id: 2,
      quote:
        "The precision agriculture tools helped us optimize fertilizer use, saving costs and improving soil health.",
      author: "Sunita Devi, Cooperative Leader",
      role: "Women's Farming Collective",
    },
    {
      id: 3,
      quote:
        "As an investor, I'm impressed by KhetiGrow's scalable model that addresses real pain points in agri-value chains.",
      author: "Vikram Mehta",
      role: "Agri-Tech Investor",
    },
  ];

  // Milestones data
  const milestones = [
    {
      year: "2018",
      title: "Founded",
      description: "Launched with vision to transform Indian agriculture",
    },
    {
      year: "2019",
      title: "First Product",
      description: "Soil health monitoring system deployed",
    },
    {
      year: "2020",
      title: "10K Farmers",
      description: "Reached milestone of 10,000 active users",
    },
    { year: "2021", title: "Series A", description: "Raised $5M in funding" },
    {
      year: "2022",
      title: "AI Integration",
      description: "Launched AI-powered crop advisory",
    },
    {
      year: "2023",
      title: "National Award",
      description: "Recognized by Govt. of India",
    },
  ];

  // Story content with expanded text
  const storyContent = {
    short: "KhetiGrow was founded in 2023 with a simple yet powerful vision: to revolutionize Indian agriculture through technology. What started as a small team of passionate agri-tech enthusiasts has now grown into a movement impacting thousands of farmers across india's all states.",
    long: "KhetiGrow was founded in 2018 with a simple yet powerful vision: to revolutionize Indian agriculture through technology. What started as a small team of passionate agri-tech enthusiasts has now grown into a movement impacting thousands of farmers across india's all states. Our journey began when our founder, Samir Kumar, witnessed firsthand the challenges faced by smallholder farmers in rural Bihar. Despite working tirelessly, farmers were struggling with low yields, unpredictable weather, and lack of access to modern techniques. We developed our first product - a soil health monitoring system - by working directly with farmers to understand their needs. Today, our suite of solutions includes AI-powered crop advisory, precision irrigation systems, and market linkage platforms. But our core philosophy remains the same: technology should serve farmers, not the other way around. Every innovation is tested and refined with farmer feedback to ensure practical utility in real-world conditions."
  };

  // Toggle video play state
  const toggleVideo = () => {
    if (videoPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setVideoPlaying(!videoPlaying);
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await videoRef.current.requestFullscreen();
      videoRef.current.controls = true;
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      videoRef.current.controls = false;
      setIsFullscreen(false);
    }
  };

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      if (!document.fullscreenElement) {
        videoRef.current.controls = false;
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Auto-rotate testimonials
  const startTestimonialRotation = () => {
    if (autoPlay) {
      testimonialInterval.current = setInterval(() => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
  };

  const stopTestimonialRotation = () => {
    clearInterval(testimonialInterval.current);
  };

  // Initialize on component mount
  useEffect(() => {
    startTestimonialRotation();
    return () => stopTestimonialRotation();
  }, [autoPlay]);

  return (
    <div className="bg-gradient-to-b from-green-50 to-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
        >
          <source src="#" type="video/mp4" />
        </video>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Cultivating <span className="text-green-300">Innovation</span>,
            Growing <span className="text-green-300">Futures</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white mb-8"
          >
            KhetiGrow is revolutionizing Indian agriculture through cutting-edge
            technology and sustainable practices
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105"
            href="#story"
          >
            Our Story <IoIosArrowForward className="ml-2" />
          </motion.a>
        </div>

        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-20">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white text-sm flex flex-col items-center cursor-pointer"
          >
            <span>Scroll Down</span>
            <svg
              className="w-6 h-6 mt-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-green-800 mb-4"
          >
            Our <span className="text-green-600">Mission</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-1 bg-green-600 mx-auto mb-6"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            To empower farmers with intelligent agricultural solutions that
            increase productivity, reduce environmental impact, and create
            sustainable livelihoods.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {[
            {
              icon: <FaLeaf className="text-4xl text-green-600" />,
              title: "Sustainable Practices",
              description:
                "We develop solutions that promote regenerative agriculture and conserve natural resources.",
            },
            {
              icon: <FaUsers className="text-4xl text-green-600" />,
              title: "Farmer First",
              description:
                "Our technology is designed with and for farmers, ensuring practical applicability.",
            },
            {
              icon: <FaChartLine className="text-4xl text-green-600" />,
              title: "Data-Driven",
              description:
                "Leveraging AI and IoT to provide actionable insights for better decision making.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-6 md:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4 md:mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-center text-green-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-center">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 bg-green-800 text-white" id="story">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-green-300">Story</span>
              </h2>
              <div className="h-1 w-20 bg-green-300 mb-6"></div>
              <p className="text-lg md:text-xl mb-6">
                {expandedStory ? storyContent.long : storyContent.short}
              </p>
              <button
                onClick={() => setExpandedStory(!expandedStory)}
                className="text-green-300 font-semibold hover:underline flex items-center"
              >
                {expandedStory ? "Show Less" : "Read More"}
                <IoIosArrowForward
                  className={`ml-1 transition-transform duration-300 ${
                    expandedStory ? "rotate-90" : ""
                  }`}
                />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative w-full mt-8 lg:mt-0"
            >
              <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-video w-full">
                <video
                  ref={videoRef}
                  poster="https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  className="w-full h-full object-cover"
                  onClick={toggleFullscreen}
                  disablePictureInPicture
                  muted
                >
                  <source src="#" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {!isFullscreen && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button
                      onClick={toggleVideo}
                      className="bg-green-600 hover:bg-green-700 text-white rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                      aria-label={videoPlaying ? "Pause video" : "Play video"}
                    >
                      {videoPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                  </div>
                )}
              </div>

              <div className="absolute -bottom-6 -left-6 bg-green-600 p-4 rounded-xl shadow-lg hidden lg:block">
                <p className="text-2xl md:text-3xl font-bold">50K+</p>
                <p className="text-sm">Farmers Empowered</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
          Meet Our <span className="text-green-600">Team</span>
        </h2>
        <div className="h-1 w-20 bg-green-600 mx-auto mb-6"></div>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Passionate individuals working together to transform agriculture
          through innovation and technology.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
        {displayedMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative group">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <p className="text-white text-sm">{member.bio}</p>
                  <div className="flex mt-4 space-x-3">
                    <a
                      href={member.social.linkedin}
                      className="bg-white text-green-700 p-2 rounded-full hover:bg-green-700 hover:text-white transition-colors duration-300"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href={member.social.twitter}
                      className="bg-white text-green-700 p-2 rounded-full hover:bg-green-700 hover:text-white transition-colors duration-300"
                      aria-label={`${member.name} Twitter`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-green-800">
                {member.name}
              </h3>
              <p className="text-green-600 mb-2">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {teamMembers.length > 4 && (
        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105"
          >
            {showAll ? 'Show Less' : 'View All Team Members'} 
            <IoIosArrowForward className={`ml-2 transition-transform ${showAll ? 'rotate-90' : ''}`} />
          </button>
        </div>
      )}
    </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What People <span className="text-green-300">Say</span>
            </h2>
            <div className="h-1 w-20 bg-green-300 mx-auto mb-6"></div>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              Hear from farmers, partners, and industry experts about their
              experiences with KhetiGrow
            </p>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-green-800 rounded-xl p-6 md:p-8 shadow-xl mb-8"
              >
                <p className="text-lg md:text-xl italic mb-6">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div>
                  <p className="font-bold">
                    {testimonials[activeTestimonial].author}
                  </p>
                  <p className="text-green-300">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center space-x-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveTestimonial(index);
                    setAutoPlay(false);
                    setTimeout(() => setAutoPlay(true), 10000);
                  }}
                  className={`w-3 h-3 rounded-full ${
                    activeTestimonial === index ? "bg-white" : "bg-green-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                ></button>
              ))}
            </div>

            <button
              onClick={() => {
                setActiveTestimonial(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                );
                setAutoPlay(false);
                setTimeout(() => setAutoPlay(true), 10000);
              }}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 bg-green-600 hover:bg-green-500 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => {
                setActiveTestimonial(
                  (prev) => (prev + 1) % testimonials.length
                );
                setAutoPlay(false);
                setTimeout(() => setAutoPlay(true), 10000);
              }}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 bg-green-600 hover:bg-green-500 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;