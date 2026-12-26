
const mongoose = require('mongoose')

// Define student information
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    education: {
        type: String,
        default: ''
    },

    skills: {
        type: [String],
        default: []
    },

    interests: {
        type: [String],
        default: []
    }

}, { timestamps: true })

// Create User model
module.exports = mongoose.model('User', userSchema)
