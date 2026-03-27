import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  connectionString: process.env.NEONDB_URl,
  ssl: {
    rejectUnauthorized: false
  }
});


console.log("ENV:", process.env.NEONDB_URl);

export default pool;