import React from "react";
import { FiSearch, FiSettings } from "react-icons/fi";
import { MdGridView } from "react-icons/md";

function VibeMatcher() {
  return (
    <div className="w-full bg-zinc-950 rounded-xl shadow-md p-4 md:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
      
      {/* 🔍 Search Bar */}
      <div className="flex items-center w-full md:w-2/3 bg-zinc-950 border border-zinc-800 rounded-md px-4 py-2 focus-within:border-teal-500 transition">
        <FiSearch className="text-gray-400 mr-3" size={18} />
        <input
          type="text"
          placeholder="Search fonts, categories or vibes..."
          className="bg-transparent w-full focus:outline-none text-gray-300 placeholder-gray-500"
        />
      </div>

      {/* ⚙️ Right Side Controls */}
      <div className="flex items-center space-x-4 text-gray-400">
        {/* Layout Toggle (Grid / List) */}
        <button className="p-2 hover:text-teal-400 transition">
          <MdGridView size={20} />
        </button>

        {/* Settings */}
        <button className="p-2 hover:text-teal-400 transition">
          <FiSettings size={20} />
        </button>
      </div>
    </div>
  );
}

export default VibeMatcher;
