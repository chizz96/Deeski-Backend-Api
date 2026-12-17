const UserProfile = require('../models/userprofile')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')

exports.editProfile = async (req, res) => {
    try {
        const { fullname, phoneNumber, address } = req.body;
        const file = req.file
        const user = await userModel.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({
                message: `User with email ${email} not found`
            })
        }

        const result = await cloudinary.uploader.upload(file.path)

        const data = {
            fullname,
            phoneNumber,
            address,
            profileImage: {
                imagePath: result.secure_url,
                imageId: result.public_id
            },
            profileBanner:{
                bannerPath: result.secure_url,
                bannerId: result.public_id
            },
        }

    const student = await UserProfile.create(data);

    res.status(201).json({
        message: 'Student created successfully',
        data: student
    })

    fs.unlinkSync(file.path)

} catch (error) {
    if(error) {
        if(req.file) {
            fs.unlinkSync(req.file.path)
        }
    }
    res.status(500).json({
        message: error.message
    })
}
}

exports.getProfile = async (req, res) => {
    try {
      const { id } = req.user;
      const user = await UserProfile.findById(id).select('fullName phoneNumber address profileBanner profileImage');
  
      if (!user) {
        return res.status(404).json({
          message: 'User not found',
        });
      }
  
      res.status(200).json({
        message: 'User profile retrieved successfully',
        data: user,
      });

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };