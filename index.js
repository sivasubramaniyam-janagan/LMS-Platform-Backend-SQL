import express from "express";
import 'dotenv/config';
import StudentRouter from "./routers/studentRouter.js";
import AuthRouter from "./routers/authRouter.js";
import cors from "cors";
import pool from "./database/db.js";



let app = express();
app.use(cors());
app.use(express.json());


app.use("/auth",AuthRouter)
app.use("/students", StudentRouter);


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});