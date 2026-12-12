// CONEXIÓN A LA BASE DE DATOS
// Un "pool" mantiene varias conexiones abiertas y las reutiliza,
// en lugar de abrir una nueva en cada petición.

const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "randy",
  database: process.env.DB_NAME || "base01",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
