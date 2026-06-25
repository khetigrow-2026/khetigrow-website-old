import { useState } from "react";
import { products } from "../data/products.js";
import ProductCard from "../components/products/ProductCard.jsx";
import SortDropdown from "../components/products/SortDropdown.jsx";
import Pagination from "../components/products/Pagination.jsx";
import FilterPanel from "../components/products/FilterPanel.jsx";

const categories = ["All","Honey","Makhana","Seed","Fruits","Seeds"];

export default function ProductsPage(){

  const [activeCategory,setActiveCategory] = useState("All");
  const [sortBy,setSortBy] = useState("Popularity");
  const [currentPage,setCurrentPage] = useState(1);

  // filter states required by FilterPanel
  const [priceRange,setPriceRange] = useState(200);
  const [minQty,setMinQty] = useState(5);
  const [maxQty,setMaxQty] = useState(10);
  const [selectedRatings,setSelectedRatings] = useState(4.5);

  const filtered = products.filter(p =>
    activeCategory === "All" || p.category === activeCategory
  );

  const sorted = [...filtered].sort((a,b)=>{
    if(sortBy==="Alphabetically, A to Z") return a.name.localeCompare(b.name);
    if(sortBy==="Alphabetically, Z to A") return b.name.localeCompare(a.name);
    if(sortBy==="Price, Low to High") return a.price-b.price;
    if(sortBy==="Price, High to Low") return b.price-a.price;
    return b.reviews-a.reviews;
  });

  const perPage = 6;
  const totalPages = Math.ceil(sorted.length/perPage);

  const paginated = sorted.slice(
    (currentPage-1)*perPage,
    currentPage*perPage
  );

  return(
    <div className="min-h-screen bg-[#2d4a1e]">

      {/* Top Category Navigation */}
      <div className="px-8 pt-6 pb-4 flex justify-between">

        <div className="flex gap-2">
          {categories.filter(c=>c!=="All").map(cat=>(
            <button
              key={cat}
              onClick={()=>{
                setActiveCategory(cat);
                setCurrentPage(1);
              }}
              className="px-5 py-2 rounded-full text-white border border-white/30 hover:bg-white/10 transition"
            >
              {cat}
            </button>
          ))}
        </div>

        <SortDropdown sortBy={sortBy} setSortBy={setSortBy}/>

      </div>


      {/* Main Section */}
      <div className="bg-gray-50 rounded-t-3xl px-8 py-8 min-h-screen">  

        <div className="max-w-7xl mx-auto flex gap-6">

          {/* Sidebar Filters */}
          <div className="w-56 flex-shrink-0">

            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-600">
                Filters
              </span>

              <button
                onClick={()=>{
                  setActiveCategory("All");
                  setPriceRange(200);
                  setMaxQty(10);
                  setSelectedRatings(4.5);
                }}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Clear All
              </button>
            </div>

            <FilterPanel
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              minQty={minQty}
              setMinQty={setMinQty}
              maxQty={maxQty}
              setMaxQty={setMaxQty}
              selectedRatings={selectedRatings}
              toggleRating={setSelectedRatings}
            />

          </div>


          {/* Products Section */}
          <div className="flex-1">

            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              Recommendations For You
            </h1>

            {paginated.length === 0 ? (

              <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                <p className="text-sm">No products found</p>
              </div>

            ) : (

              <div className="grid grid-cols-3 gap-5">
                {paginated.map(p=>(
                  <ProductCard key={p.id} product={p}/>
                ))}
              </div>

            )}

            <Pagination
              current={currentPage}
              total={totalPages}
              onChange={setCurrentPage}
            />

          </div>

        </div>

      </div>

    </div>
  );
}