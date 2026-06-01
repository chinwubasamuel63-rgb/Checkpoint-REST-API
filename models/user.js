const mongoose = require('mongoose');

// Define the Schema for a User
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true
    },
    age: {
        type: Number,
        required: [true, 'Age is required']
    }
}, {
    timestamps: true // Automatically creates 'createdAt' and 'updatedAt' fields
});

// Create and export the User model so it can be used in server.js
const User = mongoose.model('User', userSchema);
module.exports = User;