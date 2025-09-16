const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

  const Patient = sequelize.define(
    "Patient",
    {
      userId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: "users", 
          key: "id",
        },
        field: "user_id", 
      },
      bloodType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "blood_type",
      },
      medicalHistory: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "medical_history",
      },
    },
    {
      tableName: "patients",
      underscored: true,
      timestamps: false, 
    }
  );


module.exports = Patient;