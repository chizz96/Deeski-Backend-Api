'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of DataTypes lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Order.belongsTo(models.User,{
        foreignKey: "userId",
        as: "user",
        onUpdate:"CASCADE",
        onDelete:"CASCADE"
      })
      // Order.belongsToMany(models.Product, {
      //   through: models.orderItems,
      //   foreignKey: "orderId",
      //   otherKey: "productId",
      //   onUpdate:"RESTRICT",
      //   onDelete:"CASCADE"
      // })
    }
    }
  
  Order.init({
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    status: {
      type: DataTypes.ENUM('Pending',  'Preparing', 'Ready', 'Delivered')
    },
    totalAmount: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userId: {
      type:DataTypes.UUID,
      allownull: false,
      references: {
        model:"User",
        key:"id"
      },
      onUpdate:"CASCADE",
      onDelete:"CASCADE"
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
    modelName: 'Order',
    tableName: 'Orders',
    timestamps: true
  });
  return Order;
}