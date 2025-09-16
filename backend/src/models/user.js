const {DataTypes}=require('sequelize');
const sequelize=require('../config/db');

const User=sequelize.define( "User",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      userName: {               
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: "user_name",    
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "first_name",
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "last_name",
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gender: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      age: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      role: {
        type: DataTypes.ENUM("doctor", "patient"),
        allowNull: false,
      },
    },
    {
      tableName: "users",
      underscored: true,  
      timestamps: false, 
    }
  );
module.exports=User;