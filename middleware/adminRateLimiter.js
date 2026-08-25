const rateLimit = require('express-rate-limit');
const httpStatusText = require('../utils/httpStatusText');

const adminUpgradeLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5,
    message: {
        status: httpStatusText.FAIL,
        message: 'too many attempts from this IP, please try again after an hour'
    },
    standardHeaders: true,
    legacyHeaders : false
})

module.exports = adminUpgradeLimiter