'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class cartItem extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      cartItem.belongsTo(models.product,{
        foreignKey: 'productId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      })

      cartItem.belongsTo(models.Cart,{
        foreignKey: 'cartId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      })
      // define association here
    }
  }
  cartItem.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID
      },
      productId: {
        type: DataTypes.UUID,
        allowNull:false,
        references:{
          model: "Products",
          key:'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      
      cartId: {
        type: DataTypes.UUID,
        allowNull:false,
        references:{
          model: "Carts",
          key:'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },

      qauntity:{
        type: DataTypes.INTEGER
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
    modelName: 'cartItem',
    tableName: 'cartItems',
    timestamps: true
  });
  return cartItem;
};