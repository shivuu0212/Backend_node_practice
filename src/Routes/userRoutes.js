const express = require("express");
const router = express.Router();
const multer = require('multer')
const path = require('path')


const { createUser, readUsers, updateUser, deleteUser } = require("../controllers/authCrud");

const storage = multer.diskStorage({
destination: function(req , file , cb){
    cb(null, path.join(__dirname, '../public/images' )) 
},
filename: function(req,file,cb){
    const name = Date.now()+ '-' +file.originalname;
    cb(null , name)
}})

// POST /api/users/create-user
router.post("/create-user", createUser);
router.get("/:_id", readUsers);
router.put("/update-user/:id",updateUser)
router.delete("/delete-user/:id", deleteUser)
const upload = multer({ storage:storage})
module.exports = router;
