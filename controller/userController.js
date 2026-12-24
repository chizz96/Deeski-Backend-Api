const { User } = require('../models')
const bcrypt = require('bcrypt')
const  sendEmail  = require('../utils/email')
const otp_generator = require('otp-generator')
const { signUpTemplete, resendOTPTemplete, forgetPasswordTemplete } = require('../utils/emailTemplates')

exports.SignUp = async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body

        const user = await User.findOne({where: {email} });
        if (user) {
          return res.status(400).json({
            message: `User with Email: ${email} already exists`,
          });
        }

        if (password !== confirmPassword) {
          return res.status(400).json({
            message: 'Passwords do not match',
          });
        }
    
        const saltedRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, saltedRounds);
    
        const otp = otp_generator.generate(4, {
          lowerCaseAlphabets: false,
          upperCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 1 * 60 * 1000);
    
        const data = {
          fullName,
          email,
          password: hashedPassword,
          otp,
          otpExpiresAt,
        };
    
        const newUser = await User.create(data);
    
        const emailContent = {
          name: newUser.fullName,
          email: newUser.email,
          subject: 'Email verification',
          htmlContent: signUpTemplete(newUser.fullName, otp),
        };
    
        await sendEmail(emailContent);
    
        res.status(201).json({
          message: 'User created successfully',
          data: {
            fullName: newUser.fullName,
            email: newUser.email
          },
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

 exports.Login = async (req, res) => {
      try {
        const { email, password } = req.body;
    
        const user = await User.findOne({where: {email} });
        if (!user) {
          return res.status(404).json({
            message: 'User not found'
          });
        }
    
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
          return res.status(401).json({
            message: 'Invalid password'
          });
        }
    
        if (!user.isVerified) {
          return res.status(403).json({
            message: 'Email not verified. Please check your email for the verification OTP.'
          });
        }
    
        const token = jwt.sign(
          { id: user._id, email: user.email, role:user.role },
          process.env.JWT_SECRET,
          { expiresIn: '1d' }
        );
    
        res.status(200).json({
          message: 'Login successful',
          token,
          data: {
            id: user._id,
            fullName: user.firstName,
            email: user.email,
          }
        });
      } catch (error) {
        return res.status(500).json({
          message: error.message
        });
      }
    };
    
exports.verifyEmail = async (req, res) => {
      try {
        const { email, otp } = req.body;
        const user = await User.findOne({where: {email} });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (user.isVerified) {
          return res.status(400).json({
            message: 'User is already verified, please proceed to login',
          });
        }
    
        if (!user.otp || user.otp !== otp || user.otpExpiresAt < new Date()) {
          return res.status(400).json({
            message: 'Invalid OTP or Expired',
          });
        }
    
        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
    
        await user.save();
    
        res.status(200).json({
          message: 'Account verified successfully',
          data: {
            fullName: user.fullName,
            email: user.email,
          },
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };
    
exports.forgotPassword = async (req, res) => {
      try {
        const { email } = req.body;
        const user = await User.findOne({ where:{email} });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        const otp = otp_generator.generate(4, {
          upperCaseAlphabets: false,
          lowerCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 1 * 60 * 1000); 
    
        const emailSend = {
        fullName:user.fullName,
        email:user.email,
        subject:"Forgot Password",
        htmlContent:forgetPasswordTemplete(user.firstName, otp )
    }

    
        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
    
        await sendEmail(emailSend);
        await user.save();
    
        res.status(200).json({
          message: 'Password reset OTP sent to your email',
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };
  
exports.resendOTP = async (req, res) => {
      try {
        const { email } = req.body;
        const user = await User.findOne({ where:{email} });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (user.isVerified) {
          return res.status(400).json({
            message: 'User is already verified',
          });
        }
    
        const otp = otp_generator.generate(4, {
          upperCaseAlphabets: false,
          lowerCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 1 * 60 * 1000);
    
        const emailContent = {
          subject: 'Email Verification OTP',
          email: user.email,
          name: user.fullName,
          htmlContent: signUpTemplete(user.fullName, otp)
        };
    
        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
    
        await sendEmail(emailContent);
        await user.save();
    
        res.status(200).json({
          message: 'New OTP sent, please check your email',
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

exports.resetPassword = async (req, res) => {
      try {
        const { email, otp, newPassword, confirmPassword } = req.body;
    
        if (newPassword !== confirmPassword) {
          return res.status(400).json({
            message: 'Passwords do not match',
          });
        }
    
        const user = await User.findOne({ where:{email} });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (!user.otp || user.otp !== otp || user.otpExpiresAt < new Date()) {
          return res.status(400).json({
            message: 'Invalid or expired OTP',
          });
        }
    
        const saltededRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, saltededRounds);
    
        user.password = hashedPassword;
        user.otp = null;
        user.otpExpiresAt = null;
    
        await user.save();
    
        res.status(200).json({
          message: 'Password reset successfully',
        });

      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

exports.changePassword = async (req, res) => {
      try {
        const { id } = req.user;
        const { oldPassword, newPassword, confirmPassword } = req.body;
    
        if (newPassword !== confirmPassword) {
          return res.status(400).json({
            message: 'New passwords do not match',
          });
        }
    
        const user = await User.findByPk(id);
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordCorrect) {
          return res.status(400).json({
            message: 'Old password is incorrect',
          });
        }
    
        const isSamePassword = await bcrypt.compare(newPassword, user.password);
        if (isSamePassword) {
          return res.status(400).json({
            message: 'New password must be different from your old password',
          });
        }
    
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
    
        res.status(200).json({
          message: 'Password changed successfully',
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };


    exports.getAuthUsers = async(req, res)=>{
    try{
        const{ id } = req.user
        const user = await Users.findById(id)

        if (!user){
            return res.status(404).json({message:"User not found"})
        }

        // const userResponse = {
        //     fullName:user.fullName,
        //     email:user.email
        // }


        res.status(200).json({
            message:"User found", data:user
        })

    
    }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}

exports.makeAdmin = async(req, res)=>{
  try{
    const { email } = req.body

    const user = await User.findOne({where:{email}})

    if (!user){
      res.status(404).json({message:"User not Found"})
    }

    user.role = "Admin"

    await user.save()

    res.status(200).json({
          message:"Successufully made user an admin",
      })


  }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}


exports.getAllUser = async(req, res)=>{
  try{
    const user = await Category.findAll()

    return res.status(200).json({
    message: 'All Users retrieved successfully',
    data: user
  });

  }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}

