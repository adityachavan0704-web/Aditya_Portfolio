require('dotenv').config()
const mysql = require('mysql2')

const pool = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT) || 3306,
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME     || 'portfolio_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// Test the connection on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message)
    console.error('   → Make sure MySQL is running and credentials in .env are correct')
    return
  }
  console.log('✅ Connected to MySQL database:', process.env.DB_NAME)
  connection.release()
})

// Export as a promise-based pool for async/await usage
module.exports = pool.promise()
