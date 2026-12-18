'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Cart extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Cart.belongsToMany(models.Product, {
        through:models.cartItem,
        foreignKey:"cartId",
        otherKey: "productId",
        as: 'products'
      })

      Cart.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user',
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      })


      // define association here
    }
  }
  Cart.init({
   id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID
      },
      userId: {
        type: DataTypes.UUID,
        allowNull:false,
        references:{
          model: "Users",
          key:'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      
      staus:{
        type:DataTypes.ENUM('Active', 'inActive'),
        defaultValue: 'inActive'
       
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
    modelName: 'Cart',
    tableName:'Carts',
    timestamps:true
  });
  return Cart;
};