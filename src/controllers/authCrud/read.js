const { User } = require('../../models/Users')


const readUsers = async (req, res) => {
    try {


        const {_id} = req.params;
const readUserData=  await  User.findById(_id);

return res.status(200).json({
            success: true,
            message: "Read Data",
            data:readUserData
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }

}

module.exports = { readUsers }
