'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID
      },

      productName: {
        type: Sequelize.STRING,
        allowNull:false
      },

      price: {
        type: Sequelize.INTEGER,
        allowNull:false
      },

      description: {
        type: Sequelize.STRING,
        allowNull:false
      },

      stock: {
        type: Sequelize.INTEGER,
       
      },

      productImage: {
        type: Sequelize.STRING
      },

      productGallery:{
        type:Sequelize.JSON,
        allowNull:false
      },

      subCategoryId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Subcategories',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },

      avaliability:{
        type:Sequelize.ENUM('inStock','outOfStock')
      },

      slug: {
        type: Sequelize.STRING, 
      },

      sku: {
        type: Sequelize.STRING
      },

      weight:{
        type:Sequelize.INTEGER
      },

      weightUnit:{
        type:Sequelize.STRING
      },

      isActive:{
        type:Sequelize.BOOLEAN
      },

      isFeature:{
        type:Sequelize.BOOLEAN
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Products');
  }
};