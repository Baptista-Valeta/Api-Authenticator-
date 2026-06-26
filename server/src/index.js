import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDb from "./config/db.js";
import indexRoute from "./routes/index.route.js";
import userRoute from "./routes/user.route.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(indexRoute);
app.use(userRoute);

await connectDb();

app.listen(PORT, () => {
    console.log("Servidor rodando na porta", PORT);
});
