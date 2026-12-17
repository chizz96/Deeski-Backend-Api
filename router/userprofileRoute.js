const router = require('express').Router()

const { editProfile, getProfile} = require('../controller/userprofileController')

const { authenticate } = require('../Middleware/authentication')

const upload = require('../Middleware/multer')

router.patch('/editprofile', upload.single('profileImage'), upload.single('profileBanner'), editProfile)

router.get('/getprofile', authenticate, getProfile)

module.exports = router