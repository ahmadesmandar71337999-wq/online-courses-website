const mongoose = require('mongoose');

const summarySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    path: { type: String, required: true } //path to the pdf file
});

module.exports = mongoose.model('Summary', summarySchema);