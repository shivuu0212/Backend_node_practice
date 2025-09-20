const {createUser} = require('./createUser');
const {readUsers} = require('./read')
const {updateUser} = require('./updateUser')
const {deleteUser} = require('./delete')



module.exports={
    createUser,
    readUsers,
    updateUser,
    deleteUser
}