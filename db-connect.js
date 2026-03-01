const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: 'E1-M7',
    max: 20, // Número máximo de clientes en el pool. Ajustar según la carga.
    idleTimeoutMillis: 30000, // Tiempo en ms que un cliente puede estar inactivo antes de cerrarse.
    connectionTimeoutMillis: 2000, // Tiempo en ms de espera para obtener una conexión del pool antes de un error.
});

async function verificarConexion() {
    try {
         const res = await pool.connect();
         console.log('Conexión exitosa a la base de datos');
         res.release(); // Liberar la conexión de vuelta al pool
    } catch (err) {
        console.error('Error al verificar la conexión', err.stack);
    }
}
verificarConexion();