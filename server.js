const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('./models/User');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public')); // Serves our frontend files

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('DB Connection Error:', err));

// Login API Endpoint
app.post('/api/login', async (req, res) => {
    const { username, password, rememberMe } = req.body;

    try {
        // 1. Check if user exists
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid Username or Password' });
        }

        // 2. Validate password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid Username or Password' });
        }

        // 3. Generate JWT Token (Set longer expiration if 'rememberMe' is true)
        const expiresIn = rememberMe ? '30d' : '1h';
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn });

        return res.json({ success: true, token, message: 'Login successful' });

    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));