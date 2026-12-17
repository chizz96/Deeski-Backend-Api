'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

       Category.hasMany(models.Subcategory, {
        as:"subcategories",
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      })
    }
  }
  Category.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      name: {
        type: DataTypes.STRING,
         allowNull: false,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false
      },
       image: {
        type: DataTypes.JSON,
         allowNull: false,
         defaultValue:{}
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
    modelName: 'Category',
    tableName: 'Categories',
    timestamps: true
  });
  return Category;
};