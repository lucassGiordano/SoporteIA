import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'db',
  port: 3306,
  user: 'root',
  password: 'root',
  database: 'soporteia',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log('Pool de conexión MySQL configurado correctamente');

export default pool;