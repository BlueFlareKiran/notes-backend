import dotenv from 'dotenv';
dotenv.config();

import express from 'express'
import router from './routes/noteRoutes.js';
import errorMiddleware from './middlewares/errorMiddleware.js';
import pool from './db/connectDB.js';


const app = express();
app.use(express.json());

app.use('/notes',router);



const testDB = async () => {
   const res = await pool.query('SELECT * FROM notes');
   console.log(res.rows);
};

testDB();

app.use(errorMiddleware);

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
})