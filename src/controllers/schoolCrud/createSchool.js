const { School } = require("../../models/School");

const schoolData = async (req, res) => {
  try {
    const { name, address, city, email } = req.body;

    // Validation
    if (!name || !address || !city || !email) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, address, city, email) are required",
      });
    }

    console.log("📩 Incoming School:", req.body); // Debug log

    const newSchool = new School({
      name,
      address,
      city,
      email,
    });

    const savedSchool = await newSchool.save();

    return res.status(201).json({
      success: true,
      message: "School created successfully!",
      data: savedSchool,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error creating school",
      error: error.message, // ✅ Corrected
    });
  }
};

const readSchoolData = async (req, res) => {
  try {
    const { id } = req.params;

    if (id) {
      // id ke hisaab se data fetch
      const readData = await School.findById(id);

      if (!readData) {
        return res.status(404).json({
          success: false,
          message: "School data not found with this id!",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Data fetched successfully!",
        data: readData,
      });
    } else {
      // saara data fetch
      const allData = await School.find();

      return res.status(200).json({
        success: true,
        message: "All school data fetched successfully!",
        data: allData,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = { schoolData, readSchoolData };
