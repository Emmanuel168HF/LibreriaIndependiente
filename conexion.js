const mysql = require('mysql2/promise');
if (!process.env.RENDER && !process.env.RAILWAY_ENVIRONMENT) {
  require('dotenv').config();
}

const tieneVariablesSeparadas =
  Boolean(process.env.DB_HOST) ||
  Boolean(process.env.MYSQLHOST);
const urlConexion = tieneVariablesSeparadas
  ? null
  : (process.env.DB_URL || process.env.MYSQL_URL);
let datosUrl = null;
const usarTls = process.env.DB_SSL === 'true' || process.env.MYSQL_SSL === 'true';
const certificadoCa = process.env.DB_SSL_CA || process.env.MYSQL_SSL_CA;

if (urlConexion) {
  try {
    datosUrl = new URL(urlConexion);
  } catch (error) {
    console.error('La URL de MySQL configurada no tiene un formato válido.');
  }
}

if (!urlConexion && !process.env.MYSQLHOST && !process.env.DB_HOST) {
  console.warn('Atención: no hay variables de conexión MySQL configuradas.');
}

const conexion = mysql.createPool({
  host: datosUrl?.hostname || process.env.MYSQLHOST || process.env.DB_HOST,
  port: datosUrl ? Number(datosUrl.port || 3306) : Number(process.env.MYSQLPORT || process.env.DB_PORT || 3306),
  user: datosUrl ? decodeURIComponent(datosUrl.username) : (process.env.MYSQLUSER || process.env.DB_USER),
  password: datosUrl ? decodeURIComponent(datosUrl.password) : (process.env.MYSQLPASSWORD || process.env.DB_PASSWORD),
  database: datosUrl ? decodeURIComponent(datosUrl.pathname.replace(/^\/+/, '')) : (process.env.MYSQLDATABASE || process.env.DB_NAME || 'libreria_independiente'),
  ssl: usarTls
    ? {
        rejectUnauthorized: true,
        ...(certificadoCa ? { ca: certificadoCa.replace(/\\n/g, '\n') } : {})
      }
    : undefined,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = conexion;
