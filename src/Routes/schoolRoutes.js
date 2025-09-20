const express = require("express");
const router = express.Router();

const { schoolData,readSchoolData } = require("../controllers/schoolCrud");

// POST: Create School
router.post("/create-school", schoolData);
router.get("/read-school-data/:id", readSchoolData)
router.get("/read-school-data/", readSchoolData)
module.exports = router;
