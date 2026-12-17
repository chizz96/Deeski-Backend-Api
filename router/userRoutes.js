const router = require('express').Router()

const { SignUp, Login, verifyEmail, forgotPassword, resendOTP, resetPassword, changePassword } = require('../controller/userController')

router.post('/signup', SignUp)

router.post('/login', Login)

router.post('/verifyemail', verifyEmail)

router.post('/forgotpassword', forgotPassword)

router.post('/resendotp', resendOTP)

router.post('/resetpassword', resetPassword)

router.post('/changepassword', changePassword)

module.exports = router