require("dotenv").config();

module.exports = {
  development: {
    username: process.env.DB_USER || "careloop_admin",
    password: process.env.DB_PASSWORD || "your_password_here",
    database: process.env.DB_NAME || "careloop",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: "postgres"
  }
};
