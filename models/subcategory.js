'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Subcategory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
       Subcategory.belongsTo(models.Category, {
        foreignKey: 'categoryId',
        as:'categories',
        onDelete:'CASCADE',
        onUpdate: 'CASCADE'
      })

      Subcategory.hasMany(models.Product, {
        foreignKey: 'subcategoryId',
        as: 'products',
        onDelete:'CASCADE',
        onUpdate: 'CASCADE'
    })
    }
  }
  Subcategory.init({
id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      categoryId: {
        allowNull:false,
        type: DataTypes.UUID,
        references: {
          model: "Categories",
          key: "id"
        } ,
        OnUpdate: 'CASCADE',
        onDelete:'CASCADE'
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
    modelName: 'Subcategory',
    tableName: 'Subcategories',
    timestamps: true
  });
  return Subcategory;
};