export default function Services() {
  return (
    <section className="w-full bg-[#2f4a35] py-20 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-gray-300 uppercase mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            why you should choose us ?
          </h2>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">

          {/* CARD 1 */}
          <div className="w-full max-w-[220px] h-[150px] bg-[#3f5d45] rounded-xl flex flex-col items-center justify-center text-center gap-3 text-white 
  hover:bg-[#f3c46b] hover:text-black hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="text-3xl">🛒</div>
            <p className="font-medium text-sm">
              Agri E-commerce
            </p>
          </div>

          {/* CARD 2 */}
          <div className="w-full max-w-[220px] h-[150px] bg-[#3f5d45] rounded-xl flex flex-col items-center justify-center text-center gap-3 text-white 
  hover:bg-[#f3c46b] hover:text-black hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="text-3xl">📊</div>
            <p className="font-medium text-sm">
              Smart Dashboard
            </p>
          </div>

          {/* CARD 3 */}
          <div className="w-full max-w-[220px] h-[150px] bg-[#3f5d45] rounded-xl flex flex-col items-center justify-center text-center gap-3 text-white 
  hover:bg-[#f3c46b] hover:text-black hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="text-3xl">🌾</div>
            <p className="font-medium text-sm">
              Crop Insurance
            </p>
          </div>

          {/* CARD 4 */}
          <div className="w-full max-w-[220px] h-[150px] bg-[#3f5d45] rounded-xl flex flex-col items-center justify-center text-center gap-3 text-white 
  hover:bg-[#f3c46b] hover:text-black hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="text-3xl">👨‍🌾</div>
            <p className="font-medium text-sm">
              Expert Consultation
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
