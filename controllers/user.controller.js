const asyncWrapper = require('../middleware/asyncWrapper')
const User = require('../models/user.model')
const httpStatus = require('../utils/httpStatusText')
const appError = require('../utils/appError')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const generateJWT = require('../utils/generateJWT')
const verifyToken = require('../middleware/verifyToken')
const Summary = require('../models/summary.model')
const userRole = require('../utils/userRoles')
const adminCode = require('../models/adminCode.model')


const getAllUsers = asyncWrapper(
    async (req, res) => {
        console.log(req.headers)
        //get all users from DB using User model
        const query = req.query
        const limit = query.limit || 10
        const page = query.page || 1
        const skip = (page - 1) * limit
        const users = await User.find({},{__v: false, password: false}).limit(limit).skip(skip)
        res.json({ status: httpStatus.SUCCESS, data: {users: users}});
    }
)

const deleteUser = asyncWrapper(async (req, res, next) => {
    const user_id = req.params.user_id;

    const user_to_delete = await User.findByIdAndDelete(user_id);

    if (!user_to_delete) {
        const error = appError.create('User not found', 404, httpStatus.FAIL);
        return next(error);
    }

    res.status(200).json({ 
        status: httpStatus.SUCCESS, 
        data: { message: 'User deleted successfully' } 
    });
});


const register = asyncWrapper(async (req, res, next) => {
    const {firstName, lastName, email, password, role} = req.body

    const oldUser = await User.findOne({ email: email })

    if (oldUser) {
        const error = appError.create('user is already exists', 400, httpStatus.FAIL)
        return next(error)
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role
    })

    // generate JWT token
    const token =await generateJWT({email: newUser.email, id: newUser._id, role: newUser.role})
    // newUser.token = token

    await newUser.save()

    res.status(201).json({ status: httpStatus.SUCCESS, data: {addedUser: newUser}})
})

const login = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body
    if (!email || !password) {
        const error = appError.create('email and password are required', 400, httpStatus.FAIL)
        return next(error)
    }

    const user = await User.findOne({ email: email })
    if (!user) {
        const error = appError.create('user not found', 400, httpStatus.FAIL)
        return next(error)
    }

    const matchedPassword = await bcrypt.compare(password, user.password)

    //logged in successfully
    if (user && matchedPassword) {

        const token =await generateJWT({email: user.email, id: user._id, role: user.role})

        res.json({
            status: httpStatus.SUCCESS, data: {
                token: token,
                user: {
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role,
                    theme: user.theme
                }
            }
        })
    } else {
        const error = appError.create('some thing wrong or incorrect password', 500, httpStatus.ERROR)
        return next(error)
    }
})

const getProfileInfo = asyncWrapper(async (req, res, next) => {
    const user = await User.findById(req.currentUser.id).populate('favouriteSummary')
    if (!user) {
        const error = appError.create('user not found', 400, httpStatus.FAIL)
        return next(error)
    }
    res.status(200).json({
        status: httpStatus.SUCCESS, data: {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
            favouriteSummary: user.favouriteSummary,
            theme: user.theme
    }})
})

const changePassword = asyncWrapper(async (req, res, next) => {
    const { oldPassword, newPassword } = req.body

    const user = await User.findById(req.currentUser.id)
    if (!user) {
        const error = appError.create("user not found", 404, httpStatus.FAIL)
        return next(error)
    }

    const matchedPassword = await bcrypt.compare(oldPassword, user.password)

    if (!matchedPassword) {
        const error = appError.create(`old password is incorrect`, 400, httpStatus.FAIL)
        return next(error)
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    user.password = hashedPassword
    await user.save()

    res.status(200).json({ status: httpStatus.SUCCESS, data: { message: 'Password changed successfully' } })
})

const getAllSummaries = asyncWrapper(async (req, res, next) => {
    const summaries = await Summary.find({})

    res.status(200).json({ status: httpStatus.SUCCESS, data: summaries })
})

const addToFavouriteSummary = asyncWrapper(async (req, res, next) => {
    const { summaryName } = req.body
    
    const summary = await Summary.findOne({ name: summaryName })
    if (!summary) {
        const error = appError.create('summary not found', 404, httpStatus.FAIL)
        return next(error)
    }
    const user = await User.findById(req.currentUser.id)
    // check if the summary is already in the user's favouriteSummary array
    if (!user.favouriteSummary.includes(summary._id)) {
        user.favouriteSummary.push(summary._id)
        await user.save()
    }
    // populate the favouriteSummary field with the summary documents
    await user.populate('favouriteSummary')
    res.status(200).json({ status: httpStatus.SUCCESS, data: user.favouriteSummary })
})

const removeFromFavouriteSummary = asyncWrapper(async (req, res, next) => {
    const { summaryName } = req.body
    const summary = await Summary.findOne({ name: summaryName })
    if (!summary) {
        const error = appError.create('summary not found', 404, httpStatus.FAIL)
        return next(error)
    }

    const user = await User.findById(req.currentUser.id)

    if (user.favouriteSummary.includes(summary._id)) {
        user.favouriteSummary = user.favouriteSummary.filter(id => id.toString() !== summary._id.toString())
        await user.save()
    }
    await user.populate('favouriteSummary')
    res.status(200).json({ status: httpStatus.SUCCESS, data: user.favouriteSummary })
})

//upgrade user to admin 
const verifyAndUpgradeToAdmin = asyncWrapper(async (req, res, next) => {
    const { admin_code } = req.body
    const userId = req.currentUser.id

    if (!admin_code) {
        return res.status(400).json({ status: httpStatus.FAIL, message: 'admin code is required' })
    }

    const activeCodes = await adminCode.find({ isUsed: false })
    
    let validCodeDocument = null

    for (const codeDoc of activeCodes) {
        const isMatch = await (admin_code == codeDoc.codeValue)
        // const isMatch = await bcrypt.compare(admin_code, codeDoc.codeValue)
        if (isMatch) {
            validCodeDocument = codeDoc
            break
        }
    }

    if (!validCodeDocument) {
        return res.status(400).json({status:httpStatus.FAIL, message: "invalid or expired admin code"})
    }

    const updatedUser = await User.findById(userId)

    if (!updatedUser) {
        return res.status(404).json({ status: httpStatus.FAIL, message: 'user not found' })
    }

    updatedUser.role = userRole.ADMIN
    await updatedUser.save()

    validCodeDocument.isUsed = true
    await validCodeDocument.save()

    return res.status(200).json({ status: httpStatus.SUCCESS, message: 'User upgraded to admin successfully, for security reasons you must login again to update your permissions' })

})

const changeTheme = asyncWrapper(async (req, res, next) => {
    const { theme } = req.body;

    if (!['light', 'dark'].includes(theme)) {
        const error = appError.create('Invalid theme', 400, httpStatus.FAIL);
        return next(error);
    }

    const user = await User.findByIdAndUpdate(
        req.currentUser.id,
        { theme: theme },
        { new: true }
    );

    if (!user) {
        const error = app_error.create('User not found', 404, httpStatus.FAIL);
        return next(error);
    }

    res.status(200).json({ 
        status: httpStatus.SUCCESS, 
        data: { theme: user.theme } 
    });
});


const generateAdminCode = asyncWrapper(async (req, res, next) => {
    const { codeValue } = req.body;

    if (!codeValue) {
        const error = appError.create('Code value is required', 400, httpStatus.FAIL);
        return next(error);
    }

    // التحقق إذا كان الكود موجود مسبقاً وغير مستخدم لتفادي التكرار
    const existing_code = await adminCode.findOne({ codeValue: codeValue });
    if (existing_code) {
        const error = appError.create('This code already exists', 400, httpStatus.FAIL);
        return next(error);
    }

    // إنشاء الكود الجديد في قاعدة البيانات
    const new_admin_code = new adminCode({
        codeValue: codeValue,
        isUsed: false // للتأكد من أنه قابل للاستخدام مرة واحدة فقط
    });

    await new_admin_code.save();

    res.status(201).json({
        status: httpStatus.SUCCESS,
        data: { adminCode: new_admin_code }
    });
});


const updateUserName = asyncWrapper(async (req, res, next) => {
    const { firstName, lastName } = req.body;

    const trimmedFirstName = typeof firstName === 'string' ? firstName.trim() : '';
    const trimmedLastName = typeof lastName === 'string' ? lastName.trim() : '';

    if (!trimmedFirstName || !trimmedLastName) {
        return res.status(400).json({
            status: httpStatus.FAIL,
            message: 'First name and last name are required.'
        });
    }

    const user = await User.findById(req.currentUser.id);
    user.firstName = trimmedFirstName;
    user.lastName = trimmedLastName;
    await user.save();
        // req.currentUser.id,
        // { firstName: trimmedFirstName, lastName: trimmedLastName },
        // { new: true }

    if (!user) {
        return res.status(404).json({
            status: httpStatus.FAIL,
            message: 'User not found.'
        });
    }

    res.status(200).json({
        status: httpStatus.SUCCESS,
        data: { firstName: user.firstName, lastName: user.lastName }
    });
});

// Admin: add a new summary
const addSummary = asyncWrapper(async (req, res, next) => {
    const { summaryName, path } = req.body

    const name = typeof summaryName === 'string' ? summaryName.trim() : ''
    const pdfPath = typeof path === 'string' ? path.trim() : ''

    if (!name || !pdfPath) {
        const error = appError.create('summaryName and path are required', 400, httpStatus.FAIL)
        return next(error)
    }

    // name is unique in schema, but we provide a nicer error
    const existing = await Summary.findOne({ name })
    if (existing) {
        const error = appError.create('This summary name already exists', 409, httpStatus.FAIL)
        return next(error)
    }

    const created = await Summary.create({ name, path: pdfPath })

    res.status(201).json({ status: httpStatus.SUCCESS, data: created })
})

module.exports = {
    getAllUsers,
    register,
    login,
    getProfileInfo,
    changePassword,
    addToFavouriteSummary,
    removeFromFavouriteSummary,
    getAllSummaries,
    verifyAndUpgradeToAdmin,
    deleteUser,
    changeTheme,
    generateAdminCode,
    updateUserName,
    addSummary
}













