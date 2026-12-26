
const jwt = require('jsonwebtoken')

// Authentication middleware
function auth(req, res, next) {

    const authHeader = req.headers.authorization

    // Check token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Authentication required.'
        })
    }

    const token = authHeader.split(' ')[1]

    try {

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.userId = decoded.id

        // Allow next operation
        next()

    } catch (error) {

        return res.status(401).json({
            message: 'Invalid or expired token.'
        })

    }
}

module.exports = auth
