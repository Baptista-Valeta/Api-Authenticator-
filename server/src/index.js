import express from "express";
import connectDb from "./config/db.js";
import indexRoute from "./routes/index.route.js";
const app = express();

app.use(express.json);

connectDb();
app.use(indexRoute);