const asyncWrapper = require('./asyncWrapper');
const userRole = require('../utils/userRoles');
const httpStatus = require('../utils/httpStatusText');

const checkAdmin = asyncWrapper(async (req, res, next) => {

    if (req.currentUser.role !== userRole.ADMIN) {
        return res.status(403).json({
            status: httpStatus.FAIL,
            message: "Access denied. Admin privileges required."
        });
    }
    
    next(); 
});

module.exports = checkAdmin;