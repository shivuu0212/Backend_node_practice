const express = require("express");
const cors = require("cors");
const path = require("path");
const userRoute = require('./Routes/userRoutes')

const app = express();

// ===== Middleware =====
app.use(express.json());
app.use(cors());

// Static files
app.use("/images", express.static(path.join(__dirname, "../public/images")));


// ===== EJS setup =====
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Root test route
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// ===== Routes =====
const routes = require("./routes/index");
app.use("/api", routes);

// 404 Fallback
app.use((req, res) => {
  res.status(404).render("404", { title: "404 Not Found" });
});

module.exports = app;
