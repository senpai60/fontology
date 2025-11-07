const express = require("express");
const axios = require('axios')
const router = express.Router();
const { ENV_CONFIG } = require("../configs/dotenv");

const GOOGLE_FONTS_API = "https://www.googleapis.com/webfonts/v1/webfonts";

router.get("/", async (req, res) => {
  const sort = req.query.sort || "popularity";
  try {
    const response = await axios.get(GOOGLE_FONTS_API, {
      params: {
        key: process.env.GOOGLE_FONTS_API_KEY,
        sort,
      },
    });

    // 🧩 Format fonts
    const formattedFonts = response.data.items.map((font) => {
      const family = font.family.replace(/ /g, "+");
      return {
        family: font.family,
        category: font.category,
        variants: font.variants,
        subsets: font.subsets,
        // 👇 THE IMPORTANT PART
        import: `@import url('https://fonts.googleapis.com/css2?family=${family}&display=swap');`,
        // Optional: direct URL if you want to load <link> instead of import
        css_url: `https://fonts.googleapis.com/css2?family=${family}&display=swap`,
      };
    });

    res.status(200).json({
      total: formattedFonts.length,
      fonts: formattedFonts,
    });
  } catch (error) {
    console.error("Error fetching Google Fonts:", error.message);
    res.status(500).json({ error: "Failed to fetch fonts from Google API" });
  }
});

module.exports = router
