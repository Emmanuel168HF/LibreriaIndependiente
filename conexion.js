const mysql = require('mysql2/promise');
require('dotenv').config();

const urlConexion = process.env.MYSQL_URL || process.env.DB_URL;
let datosUrl = null;

if (urlConexion) {
  try {
    datosUrl = new URL(urlConexion);
  } catch (error) {
    console.error('La URL de MySQL configurada no tiene un formato válido.');
  }
}

const conexion = mysql.createPool({
  host: datosUrl?.hostname || process.env.MYSQLHOST || process.env.DB_HOST,
  port: datosUrl ? Number(datosUrl.port || 3306) : Number(process.env.MYSQLPORT || process.env.DB_PORT || 3306),
  user: datosUrl ? decodeURIComponent(datosUrl.username) : (process.env.MYSQLUSER || process.env.DB_USER),
  password: datosUrl ? decodeURIComponent(datosUrl.password) : (process.env.MYSQLPASSWORD || process.env.DB_PASSWORD),
  database: datosUrl ? decodeURIComponent(datosUrl.pathname.replace(/^\/+/, '')) : (process.env.MYSQLDATABASE || process.env.DB_NAME || 'libreria_independiente'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = conexion;
