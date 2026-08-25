const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },

    // Mandatory for course create/update
    description: { type: String, required: true, trim: true },

    // Mandatory for course create/update
    courseLink: { type: String, required: true, trim: true }
}, { timestamps: true });


module.exports = mongoose.model('Course', courseSchema);



