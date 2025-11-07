import React, { useState } from "react";
import VibeMatcher from "../components/ui/VibeMatcher";
import FilterSidebar from "../components/ui/FilterSidebar";
import FontCard from "../components/ui/FontCard";

function Discover({ fonts }) {
  const [filteredFonts, setFilteredFonts] = useState(fonts);
  const [filters, setFilters] = useState(["all"]);

  const handleFilterChange = (selectedFilters) => {
    setFilters(selectedFilters);

    if (selectedFilters.includes("all")) {
      setFilteredFonts(fonts);
    } else {
      const match = selectedFilters.map((f) => f.toLowerCase());
      const newFonts = fonts.filter((font) =>
        match.includes(font.category.toLowerCase())
      );
      setFilteredFonts(newFonts);
    }
  };

  return (
    <div className="flex bg-zinc-950 min-h-screen text-white">
      <FilterSidebar activeFilters={filters} onChange={handleFilterChange} />

      <div className="flex-1 p-8 space-y-10">
        <VibeMatcher />

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFonts?.slice(0,100).map((font, i) => (
            <FontCard key={i} font={font} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Discover;
