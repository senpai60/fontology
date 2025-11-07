const allowedOrigins = [
  "http://localhost:5173", // ✅ frontend (React dev)
  "https://your-production-domain.com", // ✅ production
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`❌ Blocked by CORS: ${origin}`);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
  ],
  credentials: true, // allow cookies or tokens across domains
  optionsSuccessStatus: 204, // for legacy browsers
};

module.exports = corsOptions;
