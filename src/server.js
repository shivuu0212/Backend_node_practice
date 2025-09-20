require("dotenv").config();
const express = require("express");
const { connectDB } = require("./config/db");
const app = require("./app");
// ✅ MongoDB connect
connectDB(process.env.MONGODB_URI);


// ✅ Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
