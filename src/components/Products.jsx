import { useEffect, useRef, useState } from "react";

import p1 from "../assets/products/litchi_honey.jpg";
import p2 from "../assets/products/litchi_honey.jpg";
import p3 from "../assets/products/litchi_honey.jpg";
import p4 from "../assets/products/litchi_honey.jpg";
import p5 from "../assets/products/litchi_honey.jpg";
import p6 from "../assets/products/litchi_honey.jpg";
import p7 from "../assets/products/litchi_honey.jpg";
import p8 from "../assets/products/litchi_honey.jpg";
import bgPattern from "../assets/images/leaf.svg";

const products = [
  { img: p1 },
  { img: p2 },
  { img: p3 },
  { img: p4 },
  { img: p5 },
  { img: p6 },
  { img: p7 },
  { img: p8 },
];

const CARD_WIDTH = 260;
const GAP = 32;
const AUTO_DELAY = 3500;
const DRAG_THRESHOLD = 80;

export default function ExploreProducts() {
  const trackRef = useRef(null);
  const isHovering = useRef(false);
  const startX = useRef(0);
  const isDragging = useRef(false);

  // Clone slides (for infinite loop)
  const slides = [
    products[products.length - 1],
    ...products,
    products[0],
  ];

  const [index, setIndex] = useState(1);
  const [animate, setAnimate] = useState(true);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovering.current) {
        setIndex((prev) => prev + 1);
      }
    }, AUTO_DELAY);

    return () => clearInterval(interval);
  }, []);

  /* ================= INFINITE RESET ================= */
  useEffect(() => {
    if (index === slides.length - 1) {
      setTimeout(() => {
        setAnimate(false);
        setIndex(1);
      }, 700);
    }

    if (index === 0) {
      setTimeout(() => {
        setAnimate(false);
        setIndex(slides.length - 2);
      }, 700);
    }
  }, [index]);

  useEffect(() => {
    if (!animate) {
      requestAnimationFrame(() => setAnimate(true));
    }
  }, [animate]);

  /* ================= DRAG HANDLERS ================= */
  const startDrag = (x) => {
    startX.current = x;
    isDragging.current = true;
  };

  const endDrag = (x) => {
    if (!isDragging.current) return;
    const diff = x - startX.current;

    if (diff > DRAG_THRESHOLD) setIndex((i) => i - 1);
    if (diff < -DRAG_THRESHOLD) setIndex((i) => i + 1);

    isDragging.current = false;
  };

  const translateX = index * (CARD_WIDTH + GAP);

  return (
    <section className="relative bg-[#2f4a35] py-24 overflow-hidden">
      {/* background texture */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `url(${bgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "500px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest text-gray-300 uppercase mb-3">
            Recently Completed Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Explore Our Products
          </h2>
        </div>

        {/* VIEWPORT */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => (isHovering.current = true)}
          onMouseLeave={() => (isHovering.current = false)}
          onMouseDown={(e) => startDrag(e.clientX)}
          onMouseUp={(e) => endDrag(e.clientX)}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          onTouchEnd={(e) =>
            endDrag(e.changedTouches[0].clientX)
          }
        >
          {/* TRACK */}
          <div
            ref={trackRef}
            className={`flex gap-8 ${
              animate
                ? "transition-transform duration-700 ease-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${translateX}px)`,
            }}
          >
            {slides.map((item, i) => {
              const isActive = i === index + 1;

              return (
                <div
                  key={i}
                  className={`
                    flex-shrink-0
                    w-[260px] h-[340px]
                    rounded-2xl
                    overflow-hidden
                    transition-all
                    duration-500
                    ${
                      isActive
                        ? "scale-[1.05] opacity-100"
                        : "opacity-70"
                    }
                  `}
                >
                  <img
                    src={item.img}
                    alt="product"
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2 mt-10">
          {products.map((_, i) => (
            <span
              key={i}
              onClick={() => setIndex(i + 1)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                index === i + 1
                  ? "bg-yellow-400 scale-125"
                  : "bg-gray-400/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
