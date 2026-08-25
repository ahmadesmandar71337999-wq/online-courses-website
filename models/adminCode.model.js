const mongoose = require('mongoose');

const adminCodeSchema = mongoose.Schema({
    codeValue: {
        type: String,
        required: true,
        unique: true
    },
    isUsed: {
        type: Boolean,
        default: false   //false == code is not used yet
    }
}, { timestamps: true })

module.exports = mongoose.model('AdminCode', adminCodeSchema)