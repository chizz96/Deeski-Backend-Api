const router = require('express').Router();
const { createSubcategory, getAllSubcategories, getSingleSubcategory, updateSubcategory, deleteSubcategory } = require('../controller/subcategoryController');
const upload = require('../Middleware/multer');
const { subCategoriesValidation, updatesubCategoryValidation } = require('../Middleware/validation/subcategoryValidation')
const { authenticate } = require('../Middleware/authentication')


router.post('/create-subcategory/:categoryId', upload.single('image'), subCategoriesValidation, createSubcategory );

router.get('/getAll-subcategories', authenticate, getAllSubcategories);

router.get('/getOne-subcategory/:id', authenticate, getSingleSubcategory);

router.patch('/update-subcategory/:id', upload.single('image'),  updatesubCategoryValidation, updateSubcategory);

router.delete('/delete-subcategory/:id', deleteSubcategory )



module.exports = router