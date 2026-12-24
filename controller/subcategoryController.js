
const { Subcategory, Category } = require('../models');


exports.createSubcategory = async (req, res) => {
try {
   const { name } = req.body;
   const { categoryId } = req.params

   const categoryExists = await Category.findByPk(categoryId);

    if (!categoryExists) {
      
     return res.status(404).json({
     message: 'Category not found'
   });
  }

   const subcategoryExists = await Subcategory.findOne({ where: { name, categoryId } });

     if (subcategoryExists) {

       return res.status(400).json({
       message: 'Subcategory already exists'
     });
    }


     const data = {
      name,
      categoryId
    };

     const subcategory = await Subcategory.create(data);

      return res.status(201).json({
      message: 'Subcategory added successfully',
      data: subcategory
     });

    } catch (error) {
       res.status(500).json({
      message: error.message
     });
    }
    };


exports.getAllSubcategories = async (req, res) => {
try {
  const subcategories = await Subcategory.findAll();

  const response ={
    name: subcategories.name
  }

  return res.status(200).json({
    message: 'Subcategories retrieved successfully',
    data: response
  });

} catch (error) {
    return res.status(500).json({
    message: error.message
    });
  }
};



exports.getSingleSubcategory = async (req, res) => {
  try {
    const { id } = req.params;

    const subcategory = await Subcategory.findByPk(id);

    if (!subcategory) {
      return res.status(404).json({
      message: 'Subcategory not found'
      });
    }

    return res.status(200).json({
      message: 'Subcategory retrieved successfully',
      data: subcategory
    });

  } catch (error) {
      return res.status(500).json({
      message: error.message
    });
  }
};





exports.updateSubcategory = async (req, res) => {
try {
  const { id } = req.params;
  const { name, categoryId } = req.body;

  const subcategory = await Subcategory.findByPk(id);

  if (!subcategory) {

    return res.status(404).json({
      message: 'Subcategory not found'
    });
  }

  const categoryExists = await Category.findByPk(categoryId);

  if (!categoryExists) {
    return res.status(404).json({
      message: 'Category not found'
    });
  }

  const data = {
  name: name || subcategory.name,
  };


  const updatedSubcategory = await subcategory.update(data);

  return res.status(200).json({
    message: 'Subcategory Updated Successfully',
    data: updatedSubcategory
  });


} catch (error) {
res.status(500).json({
message: error.message
});
}
};





exports.deleteSubcategory = async (req, res) => {
try {
const { id } = req.params;

const subcategory = await Subcategory.findByPk(id);

if (!subcategory) {
return res.status(404).json({
message: 'Subcategory not found'
});
}

await subcategory.destroy();

return res.status(200).json({
message: 'Subcategory deleted successfully'
});

} catch (error) {
return res.status(500).json({
message: error.message
});
}
};