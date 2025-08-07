const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

// Configura tu conexión a PostgreSQL
const pool = new Pool({
  user: 'root',
  host: '168.119.183.3',
  database: 'susanas_tomasl',
  password: 's7cq453mt2jnicTaQXKT',
  port: 5432,
});

app.listen(3003, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

