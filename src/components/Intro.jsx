import image from "../assets/images/agriculture.jpg";

export default function Intro() {
  return (
    <section className="w-full bg-[#2f4a35] py-16 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT IMAGE AREA */}
        <div className="relative flex justify-center lg:justify-start">
          {/* Image Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src={image}
              alt="Agriculture"
              className="w-[280px] sm:w-[340px] md:w-[380px] lg:w-[420px] h-auto object-cover"
            />
          </div>

          {/* Stats Badge */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 bg-[#6b8f5a] text-white rounded-xl px-6 py-4 flex items-center gap-4 shadow-lg">
            <div className="text-3xl">🌿</div>
            <div>
              <p className="text-xl font-bold leading-none">50+</p>
              <p className="text-sm opacity-90">
                Successfully Project Completed
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-left">
          <p className="text-sm tracking-widest text-gray-300 uppercase mb-4">
            Our Introduction
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Pure Agriculture and <br /> Organic Form
          </h2>

          <p className="text-[#f3c46b] font-semibold text-lg mb-4">
            We're Leader in Agriculture Market
          </p>

          <p className="text-gray-300 leading-relaxed mb-6 max-w-xl">
            There are many variations of passages of available but the majority
            have suffered alteration in some form, by injected humour or
            randomised words even slightly believable.
          </p>

          {/* Bullet Points */}
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-200">
              <span className="w-5 h-5 rounded-full bg-[#f3c46b] text-black flex items-center justify-center text-sm font-bold">
                ✓
              </span>
              Organic food contains more vitamins
            </li>

            <li className="flex items-center gap-3 text-gray-200">
              <span className="w-5 h-5 rounded-full bg-[#f3c46b] text-black flex items-center justify-center text-sm font-bold">
                ✓
              </span>
              Eat organic because supply meets demand
            </li>

            <li className="flex items-center gap-3 text-gray-200">
              <span className="w-5 h-5 rounded-full bg-[#f3c46b] text-black flex items-center justify-center text-sm font-bold">
                ✓
              </span>
              Organic food is never irradiated
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
