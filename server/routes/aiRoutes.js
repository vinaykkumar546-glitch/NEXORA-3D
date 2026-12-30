const express = require("express");
const { rateLimit } = require("express-rate-limit");

const {
  chatWithAI,
} = require("../controllers/aiController");

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please wait a minute.",
  },
});

router.post("/chat", aiLimiter, chatWithAI);

module.exports = router;