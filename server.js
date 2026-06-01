// 1. IMPORT REQUIRED PACKAGES
const express = require('express');
const mongoose = require('mongoose');
// Load environment variables specifying the path to the .env file
require('dotenv').config({ path: './config/.env' });

// Import the User model
const User = require('./models/User');

// 2. INITIALIZE EXPRESS APP
const app = express();

// Middleware to parse incoming JSON data in request bodies
app.use(express.json());

// 3. CONNECT TO DATABASE
const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI)
    .then(() => console.log('Successfully connected to MongoDB.'))
    .catch((err) => console.error('Database connection error:', err));


// 4. API ROUTES

// --- GET : RETURN ALL USERS ---
app.get('/users', async (req, res) => {
    try {
        // Use mongoose find() method to get all documents from the users collection
        const allUsers = await User.find();
        res.status(200).json(allUsers);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving users', error: error.message });
    }
});

// --- POST : ADD A NEW USER TO THE DATABASE ---
app.post('/users', async (req, res) => {
    try {
        // Create a new instance of the User model using data from the request body
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        });

        // Save the new user document to the database
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(400).json({ message: 'Error creating user', error: error.message });
    }
});

// --- PUT : EDIT A USER BY ID ---
app.put('/users/:id', async (req, res) => {
    try {
        // Find user by ID and update it with data passed in the body
        // { new: true } returns the updated document instead of the old one
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(400).json({ message: 'Error updating user', error: error.message });
    }
});

// --- DELETE : REMOVE A USER BY ID ---
app.delete('/users/:id', async (req, res) => {
    try {
        // Find user by ID and delete it from the collection
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User successfully deleted', deletedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
});


// 5. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});