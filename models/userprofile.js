'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserProfile extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of DataTypes lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      UserProfile.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user',
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      })
      // define association here
    }
  }
  UserProfile.init({
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    fullName: {
      type: DataTypes.STRING,
      allownull: false
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allownull: false
    },
    address: {
      type: DataTypes.STRING,
      allownull: false
    },
    profileImage: {
      type: DataTypes.JSON,
      defaultValue: {}
    },
    profileBanner: {
      type: DataTypes.JSON,
      defaultValue: {}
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
    modelName: 'UserProfile',
    tableName: 'UserProfiles',
    timestamps: true
  });
  return UserProfile;
};