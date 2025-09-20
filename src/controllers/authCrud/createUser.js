const { User } = require("../../models/Users");
const bcrypt = require('bcrypt')

const createUser = async (req, res) => {
  try {
    console.log("📩 Incoming body:", req.body);  // DEBUG
    const { username, phone, email, password } = req.body;

    const userData = new User({
      username,
      phone,
      email,
      password
    });

    const userdata = await userData.save();

    return res.status(200).json({
      success: true,
      message: "User Created!",
      data: userdata
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const userRegister = async (req, res) => {

  try {

    const { username, phone, email, password } = req.body
    const hashPassword = await bcrypt.hash(password, 10)
       const user =new User({
username,
      email,
      phone,
      password: hashPassword
  })

  const userData = await user.save();

    return res.status(200).json({ 
      success: true,
      message: "Registered Successfully!!!",
      data: userData
    })

  } catch (error) {
    return res.status(400).json({ 
      success: false,
      message: error.message
    })
  }
}





module.exports = { createUser };
