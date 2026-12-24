'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of DataTypes lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.Order, {
        as: "orders",
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      })

      User.hasOne(models.Cart, {
        foreignKey: 'userId',
        as: 'cart',
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    })

    User.hasOne(models.UserProfile, {
      foreignKey: 'userId',
      as: 'cart',
      onUpdate: "CASCADE",
      onDelete: "CASCADE"
    })

    }
  }
  User.init({
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isverified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    otp: {
      type: DataTypes.STRING
    },
    otpExpiresAt: {
      type: DataTypes.DATE
    },
    role:{
      type:DataTypes.ENUM('Customer', 'Admin'),
      defaultValue: 'Customer'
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
    modelName: 'User',
    tableName: 'Users',
    timestamps: true
  });
  return User;
};