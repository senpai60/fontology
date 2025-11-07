import React, { useState } from "react";

// ✅ Better filter categories (can come dynamically from backend)
const defaultFilters = [
  { label: "Serif", key: "serif" },
  { label: "Sans-serif", key: "sans-serif" },
  { label: "Display / Modern", key: "display" },
  { label: "Handwritten / Playful", key: "handwriting" },
  { label: "Monospace", key: "monospace" },
  { label: "All", key: "all" },
];

function FilterSidebar({ activeFilters = [], onChange }) {
  const [selected, setSelected] = useState(activeFilters);

  const toggleFilter = (key) => {
    let updated;
    if (key === "all") {
      updated = ["all"]; // reset to all
    } else {
      updated = selected.includes(key)
        ? selected.filter((f) => f !== key)
        : [...selected.filter((f) => f !== "all"), key];
    }

    setSelected(updated);
    onChange?.(updated); // notify parent (optional)
  };

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950 p-6 hidden md:block">
      <h3 className="text-lg font-semibold mb-5 text-gray-200">Filters</h3>

      <div className="space-y-3">
        {defaultFilters.map((filter) => (
          <label
            key={filter.key}
            className={`flex items-center space-x-3 cursor-pointer transition 
              ${
                selected.includes(filter.key)
                  ? "text-teal-400"
                  : "text-gray-400 hover:text-teal-300"
              }`}
          >
            <input
              type="checkbox"
              checked={selected.includes(filter.key)}
              onChange={() => toggleFilter(filter.key)}
              className="accent-teal-500 w-4 h-4"
            />
            <span>{filter.label}</span>
          </label>
        ))}
      </div>

      {/* ✅ Reset Button */}
      <div className="mt-6">
        <button
          onClick={() => {
            setSelected(["all"]);
            onChange?.(["all"]);
          }}
          className="text-sm text-gray-400 hover:text-teal-400 transition"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}

export default FilterSidebar;
