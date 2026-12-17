const Joi = require('joi');

const subCategoriesValidation = (req, res, next) => {
const schema = Joi.object({
    name: Joi.string().trim().required().messages({
    'string.empty': 'Category name is required',
    'any.required': 'Category name is required'
    })
});

const { error } = schema.validate(req.body);

if (error) {
    return res.status(400).json({
    message: error.details[0].message
    });
}

next();
};





const updatesubCategoryValidation = (req, res, next) => {
const schema = Joi.object({
    name: Joi.string().trim().optional()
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
subCategoriesValidation,
updatesubCategoryValidation
};

