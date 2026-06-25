import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FaLeaf, FaSeedling } from 'react-icons/fa';

const Loader = () => {
  const leaf1Ref = useRef(null);
  const leaf2Ref = useRef(null);
  const leaf3Ref = useRef(null);
  const leaf4Ref = useRef(null);
  const seedlingRef = useRef(null);
  const soilRef = useRef(null);
  const textRef = useRef(null);
  const lettersRef = useRef([]);
  const shineRef = useRef(null);

  // Store letters ref
  const addToLettersRef = (el) => {
    if (el && !lettersRef.current.includes(el)) {
      lettersRef.current.push(el);
    }
  };

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

    // Initial setup - hide elements
    gsap.set([leaf1Ref.current, leaf2Ref.current, leaf3Ref.current, leaf4Ref.current, seedlingRef.current], { opacity: 0 });
    gsap.set(lettersRef.current, { opacity: 0, y: 20 });
    gsap.set(shineRef.current, { x: "-100%", opacity: 0 });

    // Soil animation
    tl.fromTo(soilRef.current,
      { scaleY: 0.8, transformOrigin: "bottom center" },
      { scaleY: 1, duration: 0.5, ease: "power2.inOut" }
    );

    // Seedling growth
    tl.fromTo(seedlingRef.current,
      { scale: 0, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.8, ease: "back.out(3)" },
      "-=0.3"
    );

    // Leaves appearance with staggered animation
    tl.fromTo([leaf1Ref.current, leaf2Ref.current, leaf3Ref.current, leaf4Ref.current],
      { opacity: 0, scale: 0.5 },
      { 
        opacity: 1, 
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)"
      },
      "-=0.5"
    );

    // Leaf animations - more natural movement
    tl.to(leaf1Ref.current,
      { rotation: -25, transformOrigin: "right center", duration: 0.6, ease: "sine.inOut" },
      "-=0.5"
    );
    tl.to(leaf2Ref.current,
      { rotation: 25, transformOrigin: "left center", duration: 0.6, ease: "sine.inOut" },
      "-=0.6"
    );
    tl.to(leaf3Ref.current,
      { rotation: -15, transformOrigin: "right center", duration: 0.5, ease: "sine.inOut" },
      "-=0.5"
    );
    tl.to(leaf4Ref.current,
      { rotation: 15, transformOrigin: "left center", duration: 0.5, ease: "sine.inOut" },
      "-=0.5"
    );
    tl.to([leaf1Ref.current, leaf2Ref.current, leaf3Ref.current, leaf4Ref.current],
      { rotation: 0, duration: 0.6, ease: "sine.inOut" },
      "+=0.4"
    );

    // Text assembling effect
    tl.to(lettersRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "back.out(1.7)"
      },
      "-=0.3"
    );

    // Shine effect on "KhetiGrow"
    tl.to(shineRef.current,
      {
        x: "100%",
        opacity: 0.8,
        duration: 1.2,
        ease: "power2.inOut"
      },
      "+=0.2"
    );

    // Text pulse with more pronounced effect
    tl.to(textRef.current,
      { scale: 1.08, opacity: 0.9, duration: 0.4, ease: "power1.inOut" },
      "-=0.5"
    );
    tl.to(textRef.current,
      { scale: 1, opacity: 1, duration: 0.4, ease: "power1.inOut" },
      "-=0.4"
    );

    return () => tl.kill();
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-amber-50/90 z-50">
      <div className="relative w-40 h-40 mb-8">
        {/* Soil with more detail */}
        <div
          ref={soilRef}
          className="absolute bottom-0 w-full h-10 bg-gradient-to-b from-amber-700 to-amber-800 rounded-b-full shadow-md"
        />
       
        {/* Seedling stem with gradient */}
        <div className="absolute bottom-10 left-1/2 w-1.5 h-20 bg-gradient-to-b from-green-700 to-green-500 transform -translate-x-1/2" />
       
        {/* Seedling with shadow */}
        <div
          ref={seedlingRef}
          className="absolute bottom-30 left-1/2 transform -translate-x-1/2"
        >
          <FaSeedling className="text-green-600 text-5xl drop-shadow-md" />
        </div>
       
        {/* Leaves - now 4 leaves for fuller look */}
        <div
          ref={leaf1Ref}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: 'calc(50% - 20px)' }}
        >
          <FaLeaf className="text-green-500 text-4xl -scale-x-100 drop-shadow-sm" />
        </div>
        <div
          ref={leaf2Ref}
          className="absolute bottom-12 left-1/2 transform translate-x-1/2 -translate-y-1/2"
          style={{ right: 'calc(50% - 5px)' }}
        >
          <FaLeaf className="text-green-500 text-4xl drop-shadow-sm" />
        </div>
        {/* Additional smaller leaves higher up */}
        <div
          ref={leaf3Ref}
          className="absolute bottom-22 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
           style={{ left: 'calc(50% - 17.5px)' }}
        >
          <FaLeaf className="text-green-500 text-3xl -scale-x-100 drop-shadow-sm" />
        </div>
        <div
          ref={leaf4Ref}
          className="absolute bottom-22 left-1/2 transform translate-x-1/2 -translate-y-1/2"
          style={{ left: 'calc(50% - 12.5px)' }}
        >
          <FaLeaf className="text-green-500 text-3xl drop-shadow-sm" />
        </div>
      </div>
     
      {/* Text with assembling letters and shine effect */}
      <div ref={textRef} className="text-center relative overflow-hidden">
        <h2 className="text-3xl font-bold text-green-800 mb-1">
          {"KhetiGrow".split("").map((letter, index) => (
            <span 
              key={index} 
              ref={addToLettersRef}
              className="inline-block"
            >
              {letter}
            </span>
          ))}
        </h2>
        {/* Shine element */}
        <div 
          ref={shineRef}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none"
        />
        <p className="text-sm text-amber-700 mt-2 font-medium tracking-wide">Cultivating Growth</p>
      </div>
    </div>
  );
};

export default Loader;