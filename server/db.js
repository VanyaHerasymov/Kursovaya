const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',   // <--- БЫЛО 'kursovaya_db', СТАЛО 'postgres'
  password: 'Megadeth123',
  port: 5432,
});

module.exports = pool;