const mongoose = require("mongoose");

const schoolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,   // ✅ No duplicate emails
    lowercase: true,
    trim: true
  }
}, { timestamps: true }); // ✅ Auto createdAt & updatedAt

const School = mongoose.model("School", schoolSchema);

module.exports = { School };
