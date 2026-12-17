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