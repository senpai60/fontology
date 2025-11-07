const dotenv = require('dotenv');
dotenv.config();

const ENV_CONFIG = {
  GOOGLE_FONTS_API_KEY: process.env.GOOGLE_FONTS_API_KEY,
};

module.exports = { ENV_CONFIG };
