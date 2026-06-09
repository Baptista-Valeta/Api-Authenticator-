import { Router } from "express";
import express from "express";
const app = express();
const router = Router();
const PORT = 3333;

router.get("/", (res, req) => {
   res.json({
    name_server: "Authentication Server",
    status: "online",
    timestump: `${new Date().getDate()}-${new Date().getMonth()}-${new Date().getFullYear()}`
   }) 
});


app.listen(PORT, () => {
    console.log("Servidor rodando na porta", PORT);
});

export default router;