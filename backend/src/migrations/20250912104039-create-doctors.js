'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('doctors', {
      user_id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      specialty: {
        type: Sequelize.STRING,
        allowNull: false
      },
      experience_years: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      phone_number: {
        type: Sequelize.STRING,
        allowNull: false
      },
    
  })
  },

  async down (queryInterface, Sequelize) {
  await queryInterface.dropTable('doctors');
  }
};
