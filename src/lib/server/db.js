import mysql from 'mysql2/promise';

let pool;

export function db() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      ssl: process.env.DB_TLS === 'true' ? {
        minVersion: "TLSv1.2",
        rejectUnauthorized: true,
      } : undefined,
      connectionLimit: 5,
    });
    // Strict mode makes MySQL reject too-long or invalid values instead of silently truncating them.
    pool.on('connection', (connection) => {
      connection.query("SET SESSION sql_mode = 'STRICT_ALL_TABLES,NO_ENGINE_SUBSTITUTION'");
    });
  }
  return pool;
}

const inputErrors = ['ER_DATA_TOO_LONG', 'ER_BAD_NULL_ERROR', 'ER_CHECK_CONSTRAINT_VIOLATED',
  'ER_CONSTRAINT_FAILED', 'ER_TRUNCATED_WRONG_VALUE', 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD',
  'ER_WARN_DATA_OUT_OF_RANGE', 'WARN_DATA_TRUNCATED'];

export function errorResponse(error) {
  console.error(error);
  if (inputErrors.includes(error.code)) {
    return Response.json({ error: 'Please check your details and try again.' }, { status: 400 });
  }
  return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
}
