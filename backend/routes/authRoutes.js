
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

const router = express.Router()

// SIGNUP API
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body

        // Check all fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all fields.'
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must contain at least 6 characters.'
            })
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered.'
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const newUser = new User({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        })

        await newUser.save()

        // Generate token
        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(201).json({
            message: 'Account created successfully!',
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                education: newUser.education,
                skills: newUser.skills,
                interests: newUser.interests
            }
        })

    } catch (error) {
        res.status(500).json({
            message: 'Signup failed.'
        })
    }
})


// LOGIN API
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please enter email and password.'
            })
        }

        // Find user
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        // Generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.json({
            message: 'Login successful!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                education: user.education,
                skills: user.skills,
                interests: user.interests
            }
        })

    } catch (error) {
        res.status(500).json({
            message: 'Login failed.'
        })
    }
})

// GET LOGGED-IN USER
router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select('-password')

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            })
        }

        res.json({ user })

    } catch (error) {
        res.status(500).json({
            message: 'Unable to get user.'
        })
    }
})


// SAVE OR UPDATE STUDENT ASSESSMENT
router.put('/assessment', auth, async (req, res) => {
    try {
        const { education, skills, interests } = req.body

        if (
            !education ||
            !Array.isArray(skills) ||
            skills.length === 0 ||
            !Array.isArray(interests) ||
            interests.length === 0
        ) {
            return res.status(400).json({
                message: 'Please provide valid assessment details.'
            })
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            {
                education,
                skills,
                interests
            },
            {
                new: true,
                runValidators: true
            }
        ).select('-password')

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            })
        }

        res.json({
            message: 'Assessment saved successfully!',
            user
        })

    } catch (error) {
        res.status(500).json({
            message: 'Unable to save assessment.'
        })
    }
})

module.exports = router
