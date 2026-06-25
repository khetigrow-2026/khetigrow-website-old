import farmingImage from "../assets/images/agriculture.jpg";

export default function Challenge() {
  return (
    <section className="w-full bg-[#2f4a35] py-20 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP HEADING */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <p className="text-sm tracking-widest text-gray-300 uppercase mb-4">
            Solving Farmer's Challenges
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Turning farming challenges into smart opportunities.
          </h2>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT TEXT CONTENT */}
          <div className="space-y-10">
            
            {/* ITEM 1 */}
            <div className="flex gap-5">
              <div className="flex-shrink-0">
                <span className="w-8 h-8 rounded-full bg-[#3f5d45] text-white flex items-center justify-center text-sm font-semibold">
                  1
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Inefficient Practices
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md">
                  Traditional farming wastes time and resources. KhetiGrow's
                  AI tools make every farming step smarter and more efficient.
                </p>
              </div>
            </div>

            {/* ITEM 2 */}
            <div className="flex gap-5">
              <div className="flex-shrink-0">
                <span className="w-8 h-8 rounded-full bg-[#3f5d45] text-white flex items-center justify-center text-sm font-semibold">
                  2
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Market Challenges
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md">
                  Middlemen and unfair pricing reduce farmers' earnings.
                  KhetiGrow's Direct Market Platform connects farmers directly
                  with buyers for fair prices and better profits.
                </p>
              </div>
            </div>

            {/* ITEM 3 */}
            <div className="flex gap-5">
              <div className="flex-shrink-0">
                <span className="w-8 h-8 rounded-full bg-[#3f5d45] text-white flex items-center justify-center text-sm font-semibold">
                  3
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Sustainability Issues
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md">
                  Climate change, poor soil health, and unpredictable weather
                  impact farming long-term. KhetiGrow promotes eco-friendly
                  practices that protect both farmers and the environment.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={farmingImage}
                alt="Farming"
                className="w-[300px] sm:w-[360px] md:w-[420px] lg:w-[460px] object-cover"
              />
            </div>

            {/* Accent Block */}
            <div className="absolute -right-4 -bottom-4 w-24 h-32 bg-[#f3c46b] rounded-lg -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
