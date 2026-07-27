const express = require("express");
const path = require("path");
require("dotenv").config();

const viewRoutes = require("./routes/viewRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// ---- View engine (MVC "View" layer) ----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---- Middleware ----
app.use(express.urlencoded({ extended: true })); // parses HTML form submissions
app.use(express.json()); // parses JSON bodies for the API
app.use(express.static(path.join(__dirname, "public")));

// ---- Routes ----
app.use("/", viewRoutes); // server-rendered pages
app.use("/api", apiRoutes); // REST API (JSON)

// ---- 404 handler ----
app.use((req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ error: "Not found", detail: `No route for ${req.method} ${req.path}` });
  }
  res.status(404).send("Page not found.");
});

// ---- Centralized error handler ----
app.use((err, req, res, next) => {
  console.error(err);
  if (req.path.startsWith("/api")) {
    return res.status(500).json({ error: "Internal server error" });
  }
  res.status(500).send("Something went wrong.");
});

app.listen(PORT, () => {
  console.log(`Task Manager running on http://localhost:${PORT}`);
});
