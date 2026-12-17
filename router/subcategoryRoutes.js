const router = require('express').Router();
const { createSubcategory, getAllSubcategories, getSingleSubcategory, updateSubcategory, deleteSubcategory } = require('../controller/subcategoryController');
const upload = require('../Middleware/multer');
const { subCategoriesValidation, updatesubCategoryValidation } = require('../Middleware/validation/subcategoryValidation')
//const { authenticate } = require('../Middleware/authentication')


router.post('/create-subcategory/categoryId', upload.single('image'), subCategoriesValidation, createSubcategory );

router.get('/getAll-subcategories', getAllSubcategories);

router.get('/getOne-subcategory', getSingleSubcategory);

router.patch('/update-subcategory', upload.single('image'),  updatesubCategoryValidation, updateSubcategory);

router.delete('/delete-subcategory', deleteSubcategory )



module.exports = router