const mongoose = require('mongoose')
const validator = require('validator')
const userRole = require('../utils/userRoles')

const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required : true,
    },
    lastName: {
        type: String,
        required : true
    },
    email: {
        type: String,
        required : true,
        unique: true,
        validate : [validator.isEmail, 'field must be a valid email address']
    },
    password: {
        type: String,
        required: true,
        minlength : 5
    },
    role: {
        type: String,
        enum : [userRole.ADMIN, userRole.USER],
        default : userRole.USER
    },
    favouriteSummary: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Summary'
    }],
    theme: {
        type : String,
        enum : ['light', 'dark'],
        default : 'dark'
    }
})

module.exports = mongoose.model('User', userSchema)