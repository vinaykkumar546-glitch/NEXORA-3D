
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const aiRoutes = require("./routes/aiRoutes");

const app = express();
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT || 5000);

// Allowed frontend URLs

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map(url => url.trim())
    .filter(Boolean),
];

// Middleware

app.disable("x-powered-by");

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error("Origin not allowed by CORS");
      error.status = 403;
      return callback(error);
    },

    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Home API

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "NEXORA",
    message: "Welcome to NEXORA Backend API",
    version: "1.0.0",
  });
});

// Health Check

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "online",
    service: "NEXORA Backend",
    timestamp: new Date().toISOString(),
  });
});

// Services API

app.get("/api/services", (req, res) => {
  res.status(200).json({
    success: true,
    services: [
      {
        id: 1,
        name: "Web Development",
        description: "Modern and responsive websites",
      },
      {
        id: 2,
        name: "UI/UX Design",
        description: "Interactive digital experiences",
      },
      {
        id: 3,
        name: "Brand Identity",
        description: "Creative visual identities",
      },
      {
        id: 4,
        name: "Digital Growth",
        description: "Digital business strategies",
      },
    ],
  });
});

// Gemini AI Routes

app.use("/api/ai", aiRoutes);

// Invalid Routes

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Error Handler

app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    success: false,
    message: "Unable to process the request",
  });
});

// Start Server

const server = app.listen(PORT, "0.0.0.0");

server.on("listening", () => {
  console.log("");
  console.log("====================================");
  console.log("       NEXORA BACKEND SERVER");
  console.log("====================================");
  console.log(`Port: ${PORT}`);
  console.log("Status: Online");
  console.log("====================================");
});

server.on("error", (error) => {
  console.error("SERVER STARTUP ERROR:", error.code);
  console.error(error.message);
  process.exit(1);
});

server.on("close", () => {
  console.log("Backend server closed.");
});
