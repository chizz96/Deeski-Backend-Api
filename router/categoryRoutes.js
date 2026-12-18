const router = require('express').Router();
const { createCategory, getAllCategories, getSingleCategory, updateCategory, deleteCategory } = require('../controller/categoryController');
const upload = require('../Middleware/multer');
const { categoryValidation, updateCategoryValidation } = require('../Middleware/validation/categoryValidator')
//const { authenticate } = require('../Middleware/authentication')

router.post('/create-category', upload.single('image'), categoryValidation, createCategory );

router.get('/getAll-categories', getAllCategories);

router.get('/getOne-category/:id', getSingleCategory);

router.patch('/updateCategory/:id', upload.single('image'),  updateCategoryValidation, updateCategory);

router.delete('/delete-category/:id', deleteCategory )




module.exports = router