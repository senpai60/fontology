import React from "react";
import { useFontLoader } from "../../hooks/fontLoader"; // adjust path if needed

function FontCard({ font }) {
  const {
    family,
    category,
    import: importUrl,
    css_url,
    variants,
    subsets,
  } = font;

  // ✅ dynamically load font when card mounts
  useFontLoader(family);

  return (
    <div className="border border-zinc-800 bg-zinc-950 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-teal-500/50 transition">
      {/* Heading */}
      <div className="mb-4">
        <h3
          className="text-xl font-semibold text-teal-400"
          style={{ fontFamily: family }}
        >
          {family}
        </h3>
        <p className="text-gray-400 text-sm">Category: {category}</p>
      </div>

      {/* Font Preview */}
      <p
        className="text-gray-300 italic mb-4"
        style={{ fontFamily: family }}
      >
        The quick brown fox jumps over the lazy dog.
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {subsets?.map((tag, i) => (
          <span
            key={i}
            className="px-2 py-1 bg-zinc-800 text-teal-400 text-xs rounded-md"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-gray-400 text-sm">
        <a
          href={css_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-400 hover:text-teal-300 transition"
        >
          Preview +
        </a>
        <button className="text-teal-400 hover:text-teal-300 transition">
          Save +
        </button>
      </div>
    </div>
  );
}

export default FontCard;
