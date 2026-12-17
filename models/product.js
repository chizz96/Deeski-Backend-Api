'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Product.belongsTo(models.subCategory,{
        foreignKey: 'subCategoryId',
        as: 'subcategory',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      })


      Product.belongsToMany(models.Cart, {
        through:models.cartItem,
        foreignKey:"productId",
        otherKey: "cartId",
        as: 'products'
      })
      // define association here
    }
  }
  Product.init({
   id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },

      productName: {
        type: DataTypes.STRING,
        allowNull:false
      },

      Price: {
        type: DataTypes.INTEGER,
        allowNull:false
      },

      description: {
        type: DataTypes.STRING,
        allowNull:false
      },

      stock: {
        type: DataTypes.INTEGER,
      },

      productImage: {
        type: DataTypes.STRING
      },

      productGallery:{
        type: DataTypes.JSON,
        allowNull:false,
        defaultValue:[]
      },

      subCategoryId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'Subcategories',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },

      availability:{
        type: DataTypes.ENUM('in_Stock','outOfStock'),
        defaultValue: "in_Stock"
      },

      slug: {
        type: DataTypes.STRING, 
      },

      sku: {
        type: DataTypes.STRING
      },

      weight:{
        type: DataTypes.INTEGER
      },

      weightunit:{
        type:DataTypes.STRING
      },

      isActive:{
        type: DataTypes.BOOLEAN,
        defaultValue:false
      },

      isFeatured:{
        type: DataTypes.BOOLEAN,
        defaultValue:false
      },

      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  }, {
    sequelize,
    modelName: 'Product',
    tableName: 'Products',
    timestamps: true
  });
  return Product;
};