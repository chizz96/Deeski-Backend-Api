const router = require("express").Router()

const {createProduct, getAllProduct, getOneProduct, updateProduct, deleteProduct, searchProduct } = require("../controller/productController")

const upload = require("../Middleware/multer")

const { createProductValidation } = require("../Middleware/validation/productValidation")

const uploadMiddleware = upload.fields([
    {name: "productImage", maxCount: 1},
    {name: "productGallery", maxCount: 5}
])


router.post('/createproduct', createProductValidation, uploadMiddleware, createProduct)

router.get('/product', getAllProduct)
router.get('api/product/product/:id', getOneProduct)

router.patch('api/product/update/:id', uploadMiddleware, updateProduct)

router.delete('api/product/deleteproduct/:id', deleteProduct)

router.get('api/product/product', searchProduct)


module.exports = router

