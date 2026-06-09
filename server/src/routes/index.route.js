import { Router } from "express";
import userModel from "../models/user.model.js";

const router = Router();

router.get("/", async (req, res) => {
    return res.json({
        name_server: "Authentication Server",
        status: "online",
        date: `${new Date().getDate()}-${new Date().getMonth()}-${new Date().getFullYear()}`
    });
});

export default router;