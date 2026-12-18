const { Category, Subcategory } = require('../models');
const cloudinary = require('../config/cloudinary')
const fs = require('fs');


 exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        const file = req.file


        const categoryExists = await Category.findOne({where: { name } });

        if(categoryExists) {
                fs.unlinkSync(file.path)
            return res.status(400).json({
                message: 'Category already exists'
            })
        }

        const result = await cloudinary.uploader.upload(file.path);

        const data = {
            name,
            description,
            image: {
                path: result.secure_url,
                imageId: result.public_id
            }
        }
    const category = await Category.create(data);

        res.status(201).json({
            message: "Category added successfully",
            data: category
        })


        fs.unlinkSync(file.path)


    } catch (error) {
        if (error) {
            if(req.file) {
            fs.unlinkSync(req.file.path)
            }
        }
        res.status(500).json({
            message: error.message
        })
    }
}





exports.getAllCategories = async (req, res) => {
try {
     const categories = await Category.findAll({include: [{
     model: Subcategory,
      as: 'subcategories'
      }]
    });

    return res.status(200).json({
    message: 'Categories retrieved successfully',
    data: categories
  });

} catch (error) {
    return res.status(500).json({
    message: error.message
   });
  }
   };




exports.getSingleCategory = async (req, res) => {
try {
     const { id } = req.params;

     const category = await Category.findByPk(id, { include: [{
        model: Subcategory,
         as: 'subcategories'
       }]
     });

     if (!category) {
     return res.status(404).json({
     message: 'Category not found'
    });
   }

     return res.status(200).json({
     message: 'Category retrieved successfully',
     data: category
     });

    } catch (error) {
       return res.status(500).json({
       message: error.message
    });
    }
};



      

exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const{ name, description } = req.body;
        const file = req.file
        const category = await Category.findByPk(id);


        if(!category) {
                fs.unlinkSync(file.path)
                return res.status(404).json({
                message:'Category not found'

                })
            }

        const data = {
            name,
            description
        }

        
       if (file) {
        await  cloudinary.uploader.destroy(category.image.imageId);

       const result =  await  cloudinary.uploader.upload(file.path);
    
       data.image = {
              imageId: result.public_id,
              imagePath: result.secure_url
        }
       }
       const updatedCategory = await Category.Update(data, {where:{id}});
       res.status(200).json({
        message: "Category Updated Successfully",
        data: updatedCategory
       })


     fs.unlinkSync(file.path)

    } catch (error) {
        if (error) {
            if(req.file) {
            fs.unlinkSync(req.file.path)
            }
        }
        res.status(500).json({
            message: error.message
        })
    }
}




exports.deleteCategory = async (req, res) => {
try {
 const id = req.params.id;

     const category = await Category.findByPk(id);
     const file = req.file

        if(!category) {
           return res.status(404).json ({
                message:`Category not found`
            })
        } 
 if (category.image ) {
    const oldFilePath = category.image
    console.log(oldFilePath)
     fs.unlinkSync(oldFilePath);
    }
  
       await cloudinary.uploader.destroy(category.image.imageId)
       req.file
        await category.destroy()

        res.status(200).json({
            message: 'Category deleted successfully',
            data: category
           
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}
