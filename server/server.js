// server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// --- NEW: Serve Static Files ---
// Serve the 'client' directory as the static root
app.use(express.static(path.join(__dirname, "../client")));

// --- API Endpoints ---
// All API routes are prefixed with /api

// Simulates user login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    console.log(`Login attempt for: ${email}`);
    res.json({
      success: true,
      message: "Login successful!",
      user: { email: email },
    });
  } else {
    res
      .status(400)
      .json({ success: false, message: "Email and password are required." });
  }
});

// Simulates user registration
app.post("/api/auth/register", (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    console.log(`Registration for: ${email}`);
    res.json({
      success: true,
      message: "Registration successful!",
      user: { email: email },
    });
  } else {
    res
      .status(400)
      .json({ success: false, message: "Email and password are required." });
  }
});

// Fetches exam questions for a given subject
app.get("/api/questions/:subject", (req, res) => {
  const subject = req.params.subject;
  // Security: Prevent directory traversal
  const safeFilename = path.normalize(subject).replace(/^(\.\.[\/\\])+/, "");
  const filePath = path.join(__dirname, "questions", `${safeFilename}.json`);

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading file for subject ${subject}:`, err);
      return res
        .status(404)
        .json({ success: false, message: "Subject not found." });
    }
    res.json(JSON.parse(data));
  });
});

// --- NEW: SPA Fallback ---
// For any GET request that doesn't match a static file or API route,
// send the 'index.html' file.
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// Start the Server
app.listen(PORT, () => {
  console.log(`ExamPrep server is running on http://localhost:${PORT}`);
});
