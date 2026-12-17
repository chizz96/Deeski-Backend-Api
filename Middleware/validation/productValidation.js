const Joi = require("joi")

exports.createProductValidation = (req, res, next)=>{
    const userSchema = Joi.object({
        productName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "Product Name is Required",
            "string.empty": "PLease input the product name",
            "string.pattern.base": "Product name must be Alphabets and must be 3 characters long",
        }),
        price: Joi.number().integer().required(),

        description: Joi.string().trim().min(10).required(),

        stock: Joi.number().integer().required(),

        availability: Joi.string().valid('in_Stock','out_Of_Stock').default('in_Stock'),

        weight: Joi.number().integer().optional
        
        

        })
    

    const { error } = userSchema.validate(req.body);

    // console.log(error.details);
    
    if (error) {
        return res.status(400).json({
        message: error.details[0].message
        })
    }
next()
}