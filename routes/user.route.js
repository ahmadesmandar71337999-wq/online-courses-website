const express = require('express')
const router = express.Router()
const verifyToken = require('../middleware/verifyToken')
const userController = require('../controllers/user.controller');
const adminUpgradeLimiter = require('../middleware/adminRateLimiter')
const checkAdmin = require('../middleware/checkAdmin')

router.route('/').get(userController.getAllUsers)

router.route('/:user_id').delete(verifyToken,userController.deleteUser)

router.route('/register').post(userController.register)

router.route('/login').post(userController.login)

router.route('/profile').get(verifyToken,userController.getProfileInfo)

router.route('/changePassword').post(verifyToken,userController.changePassword)

router.route('/addToFavouriteSummary').post(verifyToken,userController.addToFavouriteSummary)

router.route('/removeFromFavouriteSummary').post(verifyToken,userController.removeFromFavouriteSummary)

router.route('/getAllSummaries').get(userController.getAllSummaries)

router.route('/upgradeToAdmin').post(verifyToken,adminUpgradeLimiter, userController.verifyAndUpgradeToAdmin)

router.route('/changeTheme').post(verifyToken, userController.changeTheme)

router.route('/updateName').post(verifyToken, userController.updateUserName)

router.route('/generateAdminCode').post(verifyToken,
    userController.generateAdminCode)

// Admin: add new summary
router.route('/addSummary').post(verifyToken, checkAdmin, userController.addSummary)

module.exports = router

