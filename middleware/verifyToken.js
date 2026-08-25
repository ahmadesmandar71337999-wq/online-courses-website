
const jwt = require('jsonwebtoken')
const httpStatus = require('../utils/httpStatusText')
const appError = require('../utils/appError')

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'] || req.headers['Authorization']

    if (!authHeader) {
        const error = appError.create('Token is required', 401, httpStatus.ERROR)
        return next(error)
    }

    const token = authHeader && authHeader.split(' ')[1]

    try {
        const secret = process.env.JWT_SECRET
        if (!secret) {
            throw new Error('JWT_SECRET is missing. Please set it in your environment (e.g., .env).')
        }

        const currentUser = jwt.verify(token, secret)
        req.currentUser = currentUser //add currentUser to req object to use it in next middlewares and controllers
        console.log("currentUser :", currentUser)
        next()
    } catch (err) {
        const error = appError.create('invalid token', 401, httpStatus.ERROR)
        return next(error)
    }
}

module.exports = verifyToken
