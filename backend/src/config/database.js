const { Sequelize } = require("sequelize");
const mysql2 = require("mysql2");

const {
  DB_HOST = process.env.DB_HOST || "127.0.0.1",
  DB_PORT = process.env.DB_PORT || "3306",
  DB_NAME = process.env.DB_NAME || "screenmanager",
  DB_USER = process.env.DB_USER || "root",
  DB_PASSWORD = process.env.DB_PASSWORD || "root",
} = process.env;

module.exports = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "mysql",
  dialectModule: mysql2,
  logging: false,
  pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
  define: { underscored: true },
});
