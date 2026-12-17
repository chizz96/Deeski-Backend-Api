const cloudinary = require('../config/cloudinary')
const { Product } = require('../models')
const fs = require('fs')

exports.createProduct = async (req, res) => {
  try {
    const { productName, Price, description, stock } = req.body;
    const { subCategoryId } = req.params;
    const file = req.files;

    // const subCategory = awiat subCategory.findByPk(subCategoryId)

    // if(!subCategory){
    //     return res.status(404).json({message: "Category not found"})

    // }

    // const product = await Product.findOne({where:{name}})
    // if(product){
    //     return res.status(400).json({message: "Product already exist"})
    // }


    if (!file.productImage && !file.productGallery){
        return res.status(400).json({
                message:'please upload product image'
            })
    }

    const productImagePath = file.productImage[0].path
    const productGallerypath = file.productGallery.map((file)=> file.path)

    const data ={
        productName, 
        Price, 
        description, 
        stock, 
        subCategoryId,
        productImage,
        productGallery:[],
        availability,
        weight
    }

    if (file.productImage){
        const result = await cloudinary.uploader.upload(productImagePath)
        data.productImage.productImageUrl = result.secure_url
        data.productImage.productImageId= result.public_id
    }

    if(file.productGallery){
        for(const file of productGallerypath){
            const result = cloudinary.uploader.upload(file)
            const obj = {}
            obj.productUrl = result.secure_url
            obj.productId = result.public_id
            data.productGallery.push(obj)
        }
    }

    const newProduct = await Product.create(data);

    if(file){
        fs.unlinkSync(file.path)
    }

    const respsonse = {
        productName: newProduct.productName,
        price:newProduct.price,
        description:newProduct.description,
        productImage:newProduct.productImage,
        productGallery:newProduct.productGallery
    }


    res.status(201).json({message:"Product Added successfully", data:respsonse});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllProduct = async(req, res) => {
    try{
        const oneProduct = await Product.findAll({
            include:[{
                model: subCategory,
                as: "subcategory",
                attributes: ["name"],

                include:{
                    model:category,
                    as:"category"
                }
            }]
        })

       const respsonse = {
        productName: oneProduct.productName,
        price:oneProduct.price,
        description:oneProduct.description,
        productImage:oneProduct.productImage,
        productGallery:oneProduct.productGallery
    }

    return res.status(200).json({message: "Products found", data:respsonse})

    }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}

exports.getOneProduct = async(req, res) => {
    try{
        const { id } = req.params
        const oneProduct = await Product.findByPk(id, {
            include:[{
                model: subCategory,
                as: "subcategory",
                attributes: ["name"],

                include:{
                    model:category,
                    as:"category"
                }
            }]
        })

        if (!oneProduct){
            return res.status(404).json({message: "Product not found"})
        }


       const respsonse = {
        productName: oneProduct.productName,
        price:oneProduct.price,
        description:oneProduct.description,
        productImage:oneProduct.productImage,
        productGallery:oneProduct.productGallery
    }
        return res.status(200).json({message: "Product found", data:respsonse})

    }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}


exports.updateProduct = async(req,res)=>{
    try{
        const { id } = req.params;
        const { productName, price, description, stock } = req.body 
        const file = req.files
        const product = await Product.findByPk(id);

        if (!product){
            if(file){
                fs.unlinkSync(file.path)
            }
            return res.status(404).json({
                message:'Product not found'
            })
        }
        const data = {
            productName,
            price,
            description,
            stock
        }


        if (file.productImage){
            if(product.productImage){
                await cloudinary.uploader.destroy(product.productImage.productImageId)
            }
            
            const result = await cloudinary.uploader.upload(productImagePath)
            data.productImage.ProductImageUrl = result.secure_url
            data.productImage.ProductImageId = result.public_id
        }

        if(file.productGallery){
            for(const file of productGallerypath){
                if(product.productGallery){
                    await cloudinary.uploader.destroy(product.productGallery.productId)
                }
                const result = cloudinary.uploader.upload(file)
                const obj = {}
                obj.productUrl = result.secure_url
                obj.productId = result.public_id
                data.productGallery.push(obj)
            }
        }



        const updatedProduct = await product.update(data);

         if(file){
            fs.unlinkSync(file.path)
        }

          const respsonse = {
            productName: updatedProduct.productName,
            price:updatedProduct.price,
            description:updatedProduct.description,
            productImage:updatedProduct.productImage,
            productGallery:updatedProduct.productGallery
        }

        return res.status(200).json({message:"Product sucessfully updated", data:respsonse})


    }catch(error){
        if(error){
            if(req.file){
                fs.unlinkSync(req.file.path)
            }
        }
        return res.status(500).json({
            error:error.message
        })
    }
}

exports.deleteProduct = async(req,res)=>{
    try{
        const { id } = req.params
        const product = await Product.findByPk(id);
        const file = req.file

        if (!product){
            if(file){
                fs.unlinkSync(file.path)
            }

            return res.status(404).json({
                message:'Product not found'
            })
        }

        await cloudinary.uploader.destroy(product.productImage.productImageId)
        await cloudinary.uploader.destroy(product.productGallery.productId)
       
        await product.destroy()

        return res.status(200).json({message:"Product sucessfully deleted"})


    }catch(error){
        return res.status(500).json({
            error:error.message
        })
    }
}

exports.searchProduct = async(req, res) => {
    try{
        const { q } = req.query
        const search = q.trim().isLowerCase()
        const oneProduct = await Product.findAll({where:{[Op.like]: `%${search}%`}}, {
            include:[{
                model: subCategory,
                as: "subcategory",
                attributes: ["name"],

                include:{
                    model:category,
                    as:"category"
                }
            }]
        })

       const respsonse = {
        productName: oneProduct.productName,
        price:oneProduct.price,
        description:oneProduct.description,
        productImage:oneProduct.productImage,
        productGallery:oneProduct.productGallery
    }

    return res.status(200).json({message: "Products found", data:respsonse})

    }catch(error){
        return res.status(500).json({
            error:error.message
          })
    }
}
