const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Appointment = sequelize.define(
    "Appointment",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      doctorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "doctors",
          key: "user_id",
        },
        field: "doctor_id",
      },
      patientId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "patients",
          key: "user_id",
        },
        field: "patient_id",
      },
      appointmentDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "appointment_date",
      },
      appointmentTime: {
        type: DataTypes.TIME,
        allowNull: false,
        field: "appointment_time",
      },
      reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("pending", "scheduled", "completed", "canceled"),
        allowNull: false,
        defaultValue: "scheduled",
      },
    },
    {
      tableName: "appointments",
      underscored: true,
      timestamps: false, 
    }
  );
module.exports = Appointment;