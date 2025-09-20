const { User } = require('../../models/Users')


// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: deletedUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User is not deleted!",
            error: error.message
        });
    }
};


module.exports = { deleteUser }