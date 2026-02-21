const mongoose = require('mongoose');

const empSchema = new mongoose.Schema({
    fname: {
        type: String,
        required: true
    },
    lname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
    },
    image: {
        type: String,
    },
    createdAt: {
        type: String,
    }
});

module.exports = mongoose.model('Employee', empSchema, 'Employee');