const { Pool } = require("pg");
require("dotenv").config({ path: __dirname + "/.env" });

const pool = new Pool({
    connectionString: process.env.SUPABASE_URL,
    ssl: { rejectUnauthorized: false }
});

pool.connect()
    .then(() => console.log("✅ Conectado a Supabase PostgreSQL"))
    .catch(err => console.error("❌ Error de conexión:", err));

module.exports = pool;
