const Joi = require('joi');

const categoryValidation = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().trim().required().messages({
    'string.empty': 'Category name is required',
    'any.required': 'Category name is required'
    }),

    description: Joi.string().required()
});

const { error } = schema.validate(req.body);

if (error) {
    return res.status(400).json({
    message: error.details[0].message
    });
}

next();
};


const updateCategoryValidation = (req, res, next) => {
    const schema = Joi.object({
    name: Joi.string().trim().optional(),

    description: Joi.string().optional()
    });

const { error } = schema.validate(req.body);

if (error) {
    return res.status(400).json({
    message: error.details[0].message
    });
}

next();
};


module.exports = {
categoryValidation,
updateCategoryValidation
};
