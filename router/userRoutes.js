const router = require('express').Router()

const { SignUp, Login, verifyEmail, forgotPassword, resendOTP, resetPassword, changePassword, getAuthUsers } = require('../controller/userController')

const {
    registerValidation,
    sendOtpValidation,
    verifyOtpValidation,
    loginValidation,
    forgotPasswordValidation,
    resetPasswordValidation,
    changePasswordValidation,
    validate,
  } = require('../Middleware/validation/userValidation')

router.post('/signup', validate(registerValidation), SignUp)

router.post('/login', validate(loginValidation), Login)

router.post('/verifyemail', validate(verifyOtpValidation), verifyEmail)

router.post('/forgotpassword', validate(forgotPasswordValidation), forgotPassword)

router.post('/resendotp', validate(sendOtpValidation), resendOTP)

router.post('/resetpassword', validate(resetPasswordValidation), resetPassword)

router.post('/changepassword', validate(changePasswordValidation), changePassword)

router.get('/api/auth/me', getAuthUsers)

module.exports = router