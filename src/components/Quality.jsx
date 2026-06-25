import img from "../assets/images/farmerwithphone.avif";

export default function Quality() {
  return (
    <section className="w-full bg-[#6f8f55]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT IMAGE */}
        <div className="relative w-full h-[420px] md:h-[520px] lg:h-full">
          <img
            src={img}
            alt="Modern Agriculture"
            className="w-full h-full object-cover"
          />

          {/* Organic Badge */}
          <div className="absolute top-6 right-6 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
            <span className="text-[10px] font-semibold text-green-700 text-center leading-tight">
              100% <br /> ORGANIC
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative px-6 sm:px-10 lg:px-16 py-16 text-white">
          
          {/* Small heading */}
          <p className="uppercase tracking-widest text-sm mb-4 opacity-90">
            Modern Agriculture
          </p>

          {/* Main heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-10">
            Providing High Quality <br /> Products
          </h2>

          {/* Feature 1 */}
          <div className="flex gap-5 items-start mb-8">
            <div className="w-14 h-14 rounded-full bg-[#5f7f45] flex items-center justify-center flex-shrink-0">
              <svg
                className="w-7 h-7 text-yellow-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M3 12h3l3 8 4-16 3 8h3" />
              </svg>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-1">
                Our Agriculture Growth
              </h4>
              <p className="text-sm leading-relaxed opacity-90 max-w-lg">
                Driving sustainable agricultural growth through smart technology.
                Empowering farmers and strengthening agriculture for the future.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/20 mb-8"></div>

          {/* Feature 2 */}
          <div className="flex gap-5 items-start">
            <div className="w-14 h-14 rounded-full bg-[#5f7f45] flex items-center justify-center flex-shrink-0">
              <svg
                className="w-7 h-7 text-yellow-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l4 4-4 4-4-4 4-4zM4 14h16v8H4z" />
              </svg>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-1">
                Making Healthy Foods
              </h4>
              <p className="text-sm leading-relaxed opacity-90 max-w-lg">
                Healthy food made naturally, with purity you can trust.
                We create healthy, natural foods for better everyday living.
              </p>
            </div>
          </div>

          {/* Decorative shapes (subtle, bottom-right) */}
          <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
            <div className="w-40 h-40 border border-white rounded-lg"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
