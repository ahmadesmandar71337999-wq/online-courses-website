const jwt = require('jsonwebtoken')

module.exports = async (payload) => {
    const secret = process.env.JWT_SECRET

    if (!secret) {
        throw new Error('JWT_SECRET is missing. Please set it in your environment (e.g., .env).')
    }

    const token = await jwt.sign(payload, secret, { expiresIn: '24h' })
    // console.log("generated token :", token)
    return token
}

