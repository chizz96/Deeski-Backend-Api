const router = require('express').Router()

const { SignUp, Login, verifyEmail, forgotPassword, resendOTP, resetPassword, changePassword, getAuthUsers,makeAdmin, getAllUser } = require('../controller/userController')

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

  const { authenticate } = require('../Middleware/authentication')

router.post('/signup', validate(registerValidation), SignUp)

router.post('/login', validate(loginValidation), Login)

router.post('/verifyemail', validate(verifyOtpValidation), verifyEmail)

router.post('/forgotpassword', validate(forgotPasswordValidation), forgotPassword)

router.post('/resendotp', validate(sendOtpValidation), resendOTP)

router.post('/resetpassword', validate(resetPasswordValidation), resetPassword)

router.post('/changepassword', validate(changePasswordValidation), authenticate, changePassword)

router.get('/api/auth/me', authenticate, getAuthUsers)

router.post('/makeadmin', authenticate, makeAdmin)

router.get('/getalluser', getAllUser)

module.exports = router