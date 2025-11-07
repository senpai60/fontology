import React from "react";
import { User2Icon } from "lucide-react";

function NavBar() {
  return (
    <nav className="sticky z-1000 top-0  bg-zinc-950 backdrop-blur-md border-b border-zinc-800 text-white">
      <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        
        {/* LEFT — LOGO */}
        <div className="flex items-center space-x-3 select-none">
          <h1 className="text-2xl font-semibold tracking-wide bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Fontology
          </h1>
        </div>

        {/* MIDDLE — NAV LINKS */}
        <div className="hidden md:flex items-center space-x-10 text-gray-400 font-medium">
          {["Discover", "My Projects", "Community"].map((item) => (
            <p
              key={item}
              className="hover:text-teal-400 transition-all duration-200 cursor-pointer relative group"
            >
              {item}
              {/* underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-teal-400 group-hover:w-full transition-all duration-300"></span>
            </p>
          ))}
        </div>

        {/* RIGHT — PROFILE + BUTTON */}
        <div className="flex items-center space-x-5">
          <button className="hidden md:flex items-center bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 transition-all duration-300 text-sm px-4 py-2 rounded-md shadow-md font-medium">
            New Project
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 flex justify-center items-center rounded-full border border-teal-500 overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300 shadow-sm shadow-teal-500/20">
            <User2Icon className="text-teal-500"></User2Icon>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
