import { useEffect, useState } from "react";

import poster1 from "../assets/carousel/poster1.png";
import poster2 from "../assets/carousel/poster1.png";
import poster3 from "../assets/carousel/poster1.png";
import poster4 from "../assets/carousel/poster1.png";

const slides = [poster1, poster2, poster3, poster4];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const next = () =>
    setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* Responsive height */}
      <div className="h-[45vh] sm:h-[55vh] md:h-[65vh] lg:h-[75vh] xl:h-[85vh]">
        {slides.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
              index === current ? "opacity-100 z-20" : "opacity-0 z-10"
            }`}
          >
            {/* Background blur for premium look */}
            <img
              src={img}
              alt="event-poster-bg"
              className="absolute w-full h-full object-cover blur-xl scale-110 opacity-40"
            />

            {/* Main poster (NO CROP) */}
            <img
              src={img}
              alt="event-poster"
              className="relative max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Left arrow */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full backdrop-blur"
      >
        ❮
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-2 sm:p-3 rounded-full backdrop-blur"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex justify-center gap-2 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              current === i ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
